from django.conf import settings
from .maya.api import permitted
from . import academy, sounds
from datetime import timedelta
from uuid import UUID
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from django.contrib.auth import authenticate, login, logout
from django.db import transaction
from django.middleware.csrf import get_token
from django.utils import timezone
from django.views.decorators.csrf import csrf_protect
from rest_framework import serializers
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from config.errors import problem
from .director import INITIAL, EPOCH, local_day, transition
from .models import Learner, Progress, LoginWindow, LearningEvent
from .placement import question, assess, recommendation

STEPS = ({"name", "native", "zone"}, {"experience", "confidence", "goals"},
         {"minutes", "topics", "interests", "mode", "teaching"})
PREFS = {"speed", "mode", "large", "reduced"}
PROFILE = set.union(*STEPS, PREFS)


class Profile(serializers.ModelSerializer):
    experience = serializers.ChoiceField(choices=["Starting", "Intermediate", "Experienced"])
    confidence = serializers.ChoiceField(choices=["Hesitant", "Building", "Comfortable"])
    teaching = serializers.ChoiceField(choices=["English", "English and Telugu"])
    mode = serializers.ChoiceField(choices=["Telugu-supported", "Bilingual", "English-focused"])
    goals = serializers.MultipleChoiceField(choices=["Conversation", "Grammar", "Vocabulary", "Pronunciation"], allow_empty=False)
    topics = serializers.MultipleChoiceField(choices=["Work", "Cooking", "Travel", "Family", "Shopping"], allow_empty=False)
    minutes = serializers.ChoiceField(choices=[5, 10, 15, 20, 30])
    speed = serializers.ChoiceField(choices=["0.75", "1", "1.25"])

    class Meta:
        model = Learner
        fields = sorted(PROFILE)
        extra_kwargs = {"name": {"allow_blank": False}}

    def validate_zone(self, value):
        try:
            ZoneInfo(value)
        except (ValueError, ZoneInfoNotFoundError):
            raise ValidationError() from None
        return value

    def validate(self, attrs):
        for key in ("topics", "goals"):
            if key in attrs:
                attrs[key] = sorted(attrs[key])
        return attrs


def snapshot(row: Learner) -> dict:
    day = local_day(row.zone)
    runs = {p.lesson: p.state for p in row.progress_set.filter(curriculum_id=row.curriculum_id)}
    history = list(row.learningevent_set.filter(action__in=["classComplete", "reviewComplete"])
                   .order_by("-id").values("progress__lesson", "action", "independent", "created")[:8])
    maya = None
    if permitted(row.user):
        maya = {"tutor": settings.MAYA_TUTOR, "voice": settings.MAYA_SPEECH,
                "recognizer": settings.MAYA_RECOGNIZER}
    return dict(sounds=sounds.overview(row), maya=maya, academy=academy.overview(row), account=row.pk, history=history,
                profile={k: getattr(row, k) for k in PROFILE}, step=row.step, revision=row.revision,
                version=row.curriculum_id, current=row.current, runs=runs, day=day,
                placement=row.placement, question=question(row.placement),
                plan=recommendation(row, runs, day))


def session_data(request):
    result = {"csrf": get_token(request), "learner": None}
    if request.user and request.user.is_authenticated:
        result["learner"] = snapshot(Learner.objects.get_or_create(user=request.user)[0])
    return Response(result)


@api_view(["GET"])
@permission_classes([AllowAny])
def session(request):
    return session_data(request)


@api_view(["POST"])
@permission_classes([AllowAny])
@csrf_protect
def signin(request):
    data = request.data
    if not isinstance(data, dict) or any(not isinstance(data.get(k), str) or not 0 < len(data[k]) <= limit
                                         for k, limit in (("username", 150), ("password", 512))):
        return problem(400)
    now = timezone.now()
    LoginWindow.objects.filter(started__lt=now-timedelta(minutes=10)).delete()
    with transaction.atomic():
        window, _ = LoginWindow.objects.select_for_update().get_or_create(
            source=request.META["REMOTE_ADDR"], defaults={"started": now})
        if now >= window.started + timedelta(minutes=10):
            window.started, window.failures = now, 0
        if window.failures >= 8:
            return problem(429)
        window.failures += 1
        window.save()
    user = authenticate(request, username=data["username"], password=data["password"])
    if user is None:
        return problem(401)
    login(request, user)
    LoginWindow.objects.filter(pk=window.pk, started=window.started).delete()
    return session_data(request)


@api_view(["POST"])
def signout(request):
    logout(request)
    return Response({"csrf": get_token(request), "learner": None})


@api_view(["GET"])
def curriculum(request):
    row = Learner.objects.get(user=request.user)
    return Response(row.curriculum.document)


def fields(data, allowed):
    if not isinstance(data, dict) or set(data) != set(allowed):
        raise ValidationError()


def save_profile(row: Learner, data: dict, onboarding: bool) -> None:
    if not isinstance(data, dict) or not data or not set(data) <= PROFILE:
        raise ValidationError()
    for key, value in data.items():
        expected = bool if key in ("large", "reduced") else int if key=="minutes" else list if key in ("topics","goals") else str
        if type(value) is not expected or (expected is list and any(not isinstance(x,str) for x in value)):
            raise ValidationError()
    if onboarding:
        if row.step >= len(STEPS):
            raise ValidationError()
        fields(data, STEPS[row.step])
    elif row.step < 4:
        raise ValidationError()
    form = Profile(row, data=data, partial=True)
    form.is_valid(raise_exception=True)
    form.save()
    if onboarding:
        row.step += 1


def lesson_event(row: Learner, data: dict, log: LearningEvent) -> None:
    action = data.get("type")
    fields(data, ["lesson", "type", "value"] if action == "answer" else ["lesson", "type"])
    if row.step != 4 or not isinstance(action, str):
        raise ValidationError()
    if action == "answer" and (not isinstance(data["value"], str) or len(data["value"]) > 512):
        raise ValidationError()
    book = row.curriculum.document
    lesson = next((x for x in book["lessons"] if x["id"] == data["lesson"]), None)
    if not lesson:
        raise ValidationError()
    run, _ = Progress.objects.get_or_create(learner=row, curriculum_id=row.curriculum_id,
                                            lesson=lesson["id"], defaults={"state": INITIAL.copy()})
    before = run.state
    after = transition(book, lesson, before, data, local_day(row.zone))
    run.state = after
    if after["origin"] and not run.completed:
        run.completed = timezone.now()
    run.due = EPOCH + timedelta(days=after["due"]) if after["due"] else None
    run.save()
    row.current = lesson["id"]
    log.progress = run
    log.activity = ".".join(map(str, [row.curriculum_id, row.current, before["stage"], before["index"],
                                     before["review"], int(before["repair"])]))
    log.action = action
    log.verdict = after["feedback"] or ""
    log.independent = after["independent"] > before["independent"]
    if after["review"] > before["review"]:
        log.action = "reviewComplete"
        log.independent = after["retained"] > before["retained"]
    elif after["stage"] == "Complete" and before["stage"] == "Assessment":
        log.action = "classComplete"
        log.verdict = str(after["check"])


@api_view(["POST"])
@transaction.atomic
def mutate(request, area):
    body = request.data
    fields(body, ["requestId", "revision", "version", "data"])
    try:
        key = UUID(str(body["requestId"]))
    except ValueError:
        return problem(400)
    data = body["data"]
    if not isinstance(data, dict):
        raise ValidationError()
    row = Learner.objects.select_for_update().get(user=request.user)
    if row.learningevent_set.filter(request_id=key).exists():
        return Response(snapshot(row))
    if type(body["revision"]) is not int or body["revision"] != row.revision or body["version"] != (4 if area == "academy" else row.curriculum_id):
        return problem(409)
    log = LearningEvent(learner=row, request_id=key, action=area, activity=area)
    if area == "sounds":
        sounds.act(row, data, log)
    elif area == "academy":
        academy.act(row, data, log)
    elif area in ("profile", "onboarding"):
        save_profile(row, data, area == "onboarding")
    elif area == "placement" and row.step == 3:
        fields(data, ["id", "answer"])
        if not isinstance(data["answer"], str) or len(data["answer"]) > 256:
            raise ValidationError()
        assess(row.placement, data["id"], data["answer"])
        log.activity = data["id"]
    elif area == "start" and row.step == 3 and not question(row.placement):
        fields(data, ["lesson"])
        if not any(x["id"] == data["lesson"] for x in row.curriculum.document["lessons"]):
            raise ValidationError()
        row.current, row.step = data["lesson"], 4
    elif area == "events":
        lesson_event(row, data, log)
    else:
        raise ValidationError()
    row.revision += 1
    row.save()
    log.save()
    return Response(snapshot(row))

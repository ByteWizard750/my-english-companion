"""Only approved synthetic development accounts may leave the local boundary."""

import base64
import io
import http.client
import os
import re
import struct
import time
import wave
from datetime import timedelta
from uuid import UUID

from django.conf import settings
from django.db import transaction
from django.db.models import Sum
from django.utils import timezone
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from config.errors import problem
from ..models import Curriculum, Learner, MayaUsage
from ..director import local_day
from .providers import Gemini, OpenAI, Sarvam, Unavailable
from .teaching import teach, SCENES


def permitted(user) -> bool:
    return bool(
        settings.MAYA_TEST_USER
        and user.get_username() == settings.MAYA_TEST_USER
        and os.getenv("DJANGO_SETTINGS_MODULE") == "config.settings"
    )


def require(test: bool) -> None:
    if not test:
        raise ValidationError()


def clean(value: object, limit: int) -> str:
    require(
        isinstance(value, str)
        and 0 < len(value.strip()) <= limit
        and not re.search(
            r"[\x00-\x08\ud800-\udfff]|@|\d{8}|sk-proj-|AIza|sk_samvaad_", value
        )
    )
    return value.strip()


def audio(value: object) -> tuple[bytes, int]:
    require(isinstance(value, str) and len(value) <= 860000)
    try:
        b = base64.b64decode(value, validate=True)
        require(
            44 < len(b) <= 640044
            and b[:4] == b"RIFF"
            and b[8:16] == b"WAVEfmt "
            and b[36:40] == b"data"
        )
        with wave.open(io.BytesIO(b)) as f:
            n = f.getnframes()
            require(
                f.getparams()[:3] == (1, 2, 16000)
                and 6000 <= n <= 320000
                and len(b) == 44 + 2 * n
            )
            pcm = f.readframes(n)
            require(
                len(pcm) == 2 * n
                and sum(v * v for (v,) in struct.iter_unpack("<h", pcm)) > n * 60**2
            )
        # Rebuild the header. No client-supplied metadata crosses the boundary.
        dst = io.BytesIO()
        with wave.open(dst, "wb") as w:
            w.setparams((1, 2, 16000, 0, "NONE", "NONE"))
            w.writeframes(pcm)
        return dst.getvalue(), round(n / 16)
    except (ValueError, EOFError, wave.Error, struct.error):
        raise ValidationError() from None


def context(row: Learner, d: dict) -> dict:
    require(
        set(d) == {"message", "history", "lesson", "scene", "corrections", "review"}
    )
    require(
        d["scene"] in SCENES
        and d["corrections"] in ("Now", "End")
        and type(d["review"]) is bool
    )
    history = d["history"]
    require(
        isinstance(history, list) and len(history) <= 4 and (history or not d["review"])
    )
    for pair in history:
        require(isinstance(pair, dict) and set(pair) == {"user", "maya"})
        clean(pair["user"], 480)
        clean(pair["maya"], 720)
    clean(d["message"], 480)
    book = Curriculum.objects.get(pk=4).document
    key = clean(d["lesson"], 12)
    require(key in book["lessons"])
    chapter = next(u for u in book["units"] if key.startswith(u["id"] + "."))
    item = next(i for i in chapter["sequence"] if i["id"] == key)
    note = book["lessons"][key]
    runs = {x.lesson: x.state for x in row.progress_set.filter(curriculum_id=4)}
    state = runs.get(key, {})
    return dict(
        **d,
        level=book["levels"][int(key[0]) - 1],
        unit=chapter["title"],
        objective=item["detail"],
        rule=note["rule"].replace(
            "I takes am. You takes are", "Use am with I and are with you"
        ),
        example=note["model"],
        stage=state.get("stage", "intro"),
        independent=state.get("independent", 0),
        missedPrompts=[note["items"][i]["q"] for i in state.get("misses", [])][-3:],
        completed=sum(bool(x["completed"]) for x in runs.values()),
        due=sum(0 < x["due"] <= local_day(row.zone) for x in runs.values()),
        language=row.mode,
        experience=row.experience,
        goals=row.goals,
        placement=row.current,
    )


@api_view(["POST"])
def turn(request):
    if not permitted(request.user):
        return problem(403)
    if int(request.META.get("CONTENT_LENGTH") or 0) > 900000:
        return problem(413)
    d = request.data
    require(
        isinstance(d, dict)
        and set(d) == {"id", "operation", "data", "synthetic"}
        and d["synthetic"] is True
    )
    try:
        ref = UUID(str(d["id"]))
    except ValueError:
        return problem(400)
    op = d["operation"]
    payload = d["data"]
    require(isinstance(payload, dict) and op in ("ask", "hear", "speak"))
    row = Learner.objects.filter(user=request.user, step=4).first()
    if not row:
        return problem(403)
    tutor = {"gemini": Gemini, "openai": OpenAI}.get(settings.MAYA_TUTOR)
    if not tutor or (op != "ask" and not settings.MAYA_SPEECH):
        return problem(503)
    speech = Sarvam()
    if op == "ask":
        ctx = context(row, payload)
        model = tutor.model
        units = 0
    elif op == "hear":
        require(
            set(payload) == {"wav", "mode", "consent"}
            and payload["consent"] is True
            and payload["mode"] in ("verbatim", "codemix")
        )
        wav, units = audio(payload["wav"])
        recognizer = {"sarvam": speech, "gemini": Gemini()}.get(
            settings.MAYA_RECOGNIZER
        )
        if not recognizer:
            return problem(503)
        model = speech.stt if recognizer is speech else Gemini.model
    else:
        require(
            set(payload) == {"text", "language"}
            and payload["language"] in ("en-IN", "te-IN")
        )
        text = clean(payload["text"], 360)
        units = len(text)
        model = speech.tts
    vendor = (
        settings.MAYA_TUTOR
        if op == "ask"
        else settings.MAYA_RECOGNIZER
        if op == "hear"
        else "sarvam"
    )
    with transaction.atomic():
        Learner.objects.select_for_update().get(pk=row.pk)
        calls = MayaUsage.objects.filter(learner=row)
        if calls.filter(reference=ref).exists():
            return problem(409)
        now = timezone.now()
        month = calls.filter(created__gte=now - timedelta(days=30))
        if (
            month.count() >= settings.MAYA_DEV_MONTH
            or month.filter(provider=vendor).count()
            >= settings.MAYA_DEV_PROVIDER_MONTH.get(vendor, 0)
            or calls.filter(created__gte=now - timedelta(minutes=1)).count()
            >= settings.MAYA_DEV_MINUTE
            or calls.filter(created__gte=now - timedelta(days=1)).count()
            >= settings.MAYA_DEV_DAY
        ):
            return problem(429)
        if vendor == "sarvam":
            # Include pending and failed attempts. Round the aggregate upward.
            speech_calls = month.filter(provider=vendor)

            def total(operation: str) -> int:
                return (
                    speech_calls.filter(operation=operation).aggregate(
                        n=Sum("input_units")
                    )["n"]
                    or 0
                ) + (units if op == operation else 0)

            if model not in ("saaras:v4", "bulbul:v3"):
                return problem(503)
            if (
                total("hear") * 49 + total("speak") * 18000
                > settings.MAYA_DEV_SARVAM_PAISE * 60000
            ):
                return problem(429)
        log = calls.create(
            learner=row,
            provider=vendor,
            reference=ref,
            model=model,
            operation=op,
            input_units=units,
        )
    start = time.monotonic()
    try:
        if op == "ask":
            data, log.input_units, log.output_units = teach(tutor(), ctx)
        elif op == "hear":
            data = {
                "transcript": clean(recognizer.transcribe(wav, payload["mode"]), 480)
            }
        else:
            data = {"audio": speech.speak(text, payload["language"])}
        log.status = 200
    except Unavailable as error:
        log.status = 429 if error.args == (429,) else 503
    except TimeoutError:
        log.status = 504
    except (
        ValueError,
        TypeError,
        LookupError,
        OSError,
        http.client.HTTPException,
        ValidationError,
        OverflowError,
    ):
        log.status = 502
    log.milliseconds = round(1000 * (time.monotonic() - start))
    log.save()
    if log.status != 200:
        return problem(log.status)
    return Response({"result": data, "ms": log.milliseconds, "model": model})

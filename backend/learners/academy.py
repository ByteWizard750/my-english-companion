"""Additional v4 Director. The caller owns the learner lock and event transaction."""
from datetime import timedelta

from django.utils import timezone
from rest_framework.exceptions import ValidationError

from .director import EPOCH, local_day, normal
from .models import Bookmark, Curriculum, Learner, LearningEvent, Progress


def overview(row: Learner) -> dict:
    recent = row.progress_set.filter(curriculum_id=4).order_by("-updated")
    return dict(saved=list(row.bookmark_set.filter(curriculum_id=4).values_list("target", flat=True)),
                work={p.lesson: p.state for p in recent}, latest=next((p.lesson for p in recent), None))


def require(valid):
    if not valid:
        raise ValidationError()


def act(row: Learner, data: dict, event: LearningEvent) -> None:
    require(row.step == 4)
    key, op = data.get("lesson"), data.get("type")
    require(isinstance(key, str) and isinstance(op, str))
    book = Curriculum.objects.get(pk=4).document
    require(key in book["lessons"])
    lesson = book["lessons"][key]
    if op == "bookmark":
        target = data.get("target")
        require(set(data) == {"type", "lesson", "target", "saved"} and type(data["saved"]) is bool)
        require(target in [key] + [key+"-w"+str(i) for i in range(len(lesson.get("words", [])))])
        args = dict(learner=row, curriculum_id=4, target=target)
        if data["saved"]:
            Bookmark.objects.get_or_create(**args)
        else:
            Bookmark.objects.filter(**args).delete()
        event.activity = "4."+target
        return
    require(set(data) == ({"type", "lesson", "value"} if op == "answer" else {"type", "lesson"}))
    record, _ = Progress.objects.get_or_create(learner=row, curriculum_id=4, lesson=key, defaults={"state": dict(
        stage="intro", index=0, errors=0, assisted=False, score=0, review=0, retained=0, due=0,
        attempts=0, independent=0, misses=[], feedback="", spoken=False, completed=False)})
    s = record.state
    stage, i = s["stage"], s["index"]
    event.activity = f"4.{key}.{stage}.{i}.{s['review']}"
    event.progress = record
    event.action = op
    day = local_day(row.zone)
    unit = next(u for u in book["units"] if u["id"] == key.rsplit(".", 1)[0])
    assessment = unit["sequence"][-1]["id"] == key
    if op == "begin" and stage == "intro":
        if assessment:
            prior = [x["id"] for x in unit["sequence"][:-1]]
            require(row.progress_set.filter(curriculum_id=4, lesson__in=prior, completed__isnull=False).count() == len(prior))
        s["stage"] = "notice"
    elif op == "practice" and stage == "notice":
        s["stage"] = "guided"
    elif op == "rehearsed" and stage == "speak":
        s.update(stage="check", spoken=True)
    elif op == "review" and stage == "done" and 0 < s["due"] <= day:
        s.update(stage="recall", index=(8+s["review"]) % len(lesson["items"]))
    elif stage in ("guided", "check", "recall"):
        if op == "hint" and not s["feedback"]:
            s["assisted"] = True
        elif op == "answer" and not s["feedback"]:
            value = data["value"]
            require(isinstance(value, str) and 0 < len(value) <= 200 and normal(value))
            ok = normal(value) in [normal(a) for a in lesson["items"][i]["a"]]
            s["attempts"] += 1
            if ok:
                event.independent = not (s["assisted"] or s["errors"])
                s["feedback"] = "independent" if event.independent else "supported"
                s["independent"] += int(event.independent)
                if stage == "check":
                    s["score"] += int(event.independent)
            else:
                s["errors"] += 1
                if i not in s["misses"]:
                    s["misses"].append(i)
            event.verdict = s["feedback"] or "retry"
        elif op == "model" and s["errors"] >= 2 and not s["feedback"]:
            s["feedback"] = "model"
        elif op == "next" and s["feedback"]:
            if stage == "recall":
                passed = s["feedback"] == "independent"
                s["review"] += 1
                s["retained"] += int(passed)
                n = s["retained"]
                s["stage"] = "done"
                s["due"] = (max(day+1, s["origin"]+book["days"][n]) if passed else day+1) if n<len(book["days"]) else 0
                event.action = "academyReview"
                event.independent = passed
            elif i == 7:
                record.completed = timezone.now()
                s.update(stage="done", completed=True, origin=day, due=day+book["days"][0])
                event.action = "academyComplete"
            else:
                s.update(index=i+1, stage="speak" if i == 1 else stage)
            s.update(errors=0, assisted=False, feedback="")
        else:
            raise ValidationError()
    else:
        raise ValidationError()
    record.due = EPOCH + timedelta(days=s["due"]) if s["due"] else None
    record.save()

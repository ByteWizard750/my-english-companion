"""Studio v1. Listening and self-rehearsal never change lesson mastery."""

from zoneinfo import ZoneInfo
from django.utils.crypto import salted_hmac
from rest_framework.exceptions import ValidationError
from .director import EPOCH
from .models import Learner, LearningEvent

TOPICS = "th vw ship full back bet street school spoon desks teen fifteen link rhythm tune voiced hiss buzz open schwa".split()


def target(row: Learner, topic: str, checks: int) -> int:
    return salted_hmac("studio1", f"{row.pk}:{checks}:{topic}").digest()[0] % 2


def act(row: Learner, data: dict, event: LearningEvent) -> None:
    topic = data.get("topic")
    if row.step != 4 or topic not in TOPICS:
        raise ValidationError()
    event.activity = topic
    event.action = "studio1"
    if set(data) == {"topic"}:
        event.verdict = "rehearsed"
    elif (
        set(data) == {"topic", "choice"}
        and type(data["choice"]) is int
        and data["choice"] in (0, 1)
    ):
        event.independent = True
        event.verdict = (
            "heard"
            if target(
                row,
                topic,
                row.learningevent_set.filter(
                    action="studio1", activity=topic, independent=True
                ).count(),
            )
            == data["choice"]
            else "revisit"
        )
    else:
        raise ValidationError()


def overview(row: Learner) -> dict:
    if row.step != 4:
        return {}
    result = {
        k: dict(target=0, guided=0, checks=0, hits=0, due=0, streak=0, last="")
        for k in TOPICS
    }
    zone = ZoneInfo(row.zone)
    events = (
        row.learningevent_set.filter(action="studio1")
        .order_by("id")
        .values_list("activity", "verdict", "created")
    )
    for topic, verdict, stamp in events.iterator():
        item = result[topic]
        day = (stamp.astimezone(zone).date() - EPOCH).days
        if verdict == "rehearsed":
            item["guided"] += 1
            if not item["due"]:
                item["due"] = day + 1
            continue
        item["last"] = verdict
        item["checks"] += 1
        if verdict == "revisit":
            item.update(due=day + 1, streak=0)
        else:
            item["hits"] += 1
            if not item["streak"] or day >= item["due"]:
                item["streak"] += 1
                item["due"] = day + (1, 3, 7, 14)[min(3, item["streak"] - 1)]
    for key, entry in result.items():
        entry["target"] = target(row, key, entry["checks"])
    return result

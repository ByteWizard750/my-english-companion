"""Authority for account-backed transitions. Only the server supplies state, policy and day."""
import re
from datetime import date
from zoneinfo import ZoneInfo

from django.utils import timezone
from rest_framework.exceptions import ValidationError

EPOCH = date(1970, 1, 1)
INITIAL = dict(stage="Introduction", index=0, paused=False, assisted=False, miss=0,
               feedback=None, attempts=0, correct=0, independent=0, hints=0, help=0,
               check=0, review=0, retained=0, origin=0, due=0, repair=False,
               remedied=False, coreWins=0, reviewWins=0)


def local_day(zone: str) -> int:
    return (timezone.localdate(timezone=ZoneInfo(zone)) - EPOCH).days


def normal(text: str) -> str:
    text = re.sub(r"[.,?!]", "", text.lower().replace("’", "'"))
    text = re.sub(r"\b(he|she|i|they|we)'ll\b", r"\1 will", text)
    text = re.sub(r"^(yesterday|every day|last night) (.+)$", r"\2 \1", text)
    return " ".join(text.split())


def judge(item: dict, text: str) -> str:
    value = normal(text)
    if not value:
        raise ValidationError()
    accepted = [normal(x) for x in item["accept"]]
    if value in accepted:
        return "correct"
    if any(len(set(a.split()) & set(value.split())) >= 2 for a in accepted) or (
            value == "visitted" and "visited" in accepted):
        return "partial"
    return "retry"


def transition(book: dict, lesson: dict, previous: dict, event: dict, day: int) -> dict:
    s = previous.copy()
    stage, i, code = s["stage"], s["index"], lesson["id"]
    p = book["policy"]
    e = event["type"]
    done = s["feedback"] in ("correct", "model")

    def move(target: str, pos: int = 0, **patch) -> dict:
        s.update(stage=target, index=pos, miss=0, feedback=None, assisted=False,
                 repair=False, remedied=False)
        s.update(patch)
        return s

    if s["paused"]:
        if e != "resume":
            raise ValidationError()
        return dict(s, paused=False)
    if e == "pause" and stage != "Complete":
        return dict(s, paused=True)
    if e == "repeat" and stage == "Complete":
        return move("Introduction", check=0, coreWins=0)
    if e == "review" and stage == "Complete" and 0 < s["due"] <= day:
        return move("Revision", reviewWins=0)
    if e == "begin" and stage == "Introduction":
        return move("Understand")
    if stage == "Understand" and e == "next":
        return move("Build")
    if e == "selfConfirm" and stage == "Guided speaking":
        return move(stage, i + 1) if i + 1 < len(lesson["questions"]) else move("Free speaking")
    if e == "selfConfirm" and stage == "Free speaking":
        return move("Assessment")
    if e == "telugu":
        return dict(s, help=s["help"] + 1, assisted=True)
    if stage not in ("Build", "Assessment", "Revision"):
        raise ValidationError()
    if stage == "Build":
        item = book["repairItems"][code] if s["repair"] else lesson["drills"][i]
        if e == "optional" and not s["repair"] and not s["feedback"] and i >= p["core"] and s["coreWins"] >= 2:
            return move("Guided speaking")
        if (e == "practice" and s["miss"] >= p["repair"] and i < p["core"]
                and not (done or s["repair"] or s["remedied"])):
            return dict(s, repair=True, feedback=None, miss=0, assisted=True)
    elif stage == "Revision":
        item = lesson["returns"][i if code == "K1" else s["review"]]
    else:
        item = lesson["check"][i]
    if e in ("hint", "explain") and not done:
        return dict(s, hints=s["hints"] + 1, assisted=True)
    if e == "retry" and s["feedback"] and not done:
        return dict(s, feedback=None)
    if e == "model" and s["miss"] >= p["limit"] and not done:
        return dict(s, feedback="model", assisted=True)
    if e == "answer" and not s["feedback"]:
        result = judge(item, event["value"])
        ok = result == "correct"
        independent = ok and not (s["assisted"] or s["miss"] or s["repair"] or item.get("audio"))
        s["attempts"] += 1
        s["correct"] += int(ok)
        s["miss"] += int(not ok)
        s["feedback"] = result
        if independent:
            s["independent"] += 1
            s[{"Build": "coreWins", "Assessment": "check", "Revision": "reviewWins"}[stage]] += 1
        return s
    if e != "next" or not done:
        raise ValidationError()
    if s["repair"]:
        return move(stage, i, remedied=True, assisted=True)
    if stage == "Build":
        return move(stage, i+1) if i+1 < len(lesson["drills"]) else move("Guided speaking")
    if stage == "Assessment":
        if i+1 < len(lesson["check"]):
            return move(stage, i+1)
        if not s["origin"]:
            s.update(origin=day, due=day+p["days"][0])
        return move("Complete")
    if code == "K1" and i+1 < len(lesson["returns"]):
        return move(stage, i+1)
    n = s["review"] + 1
    s["review"] = n
    s["retained"] += int(s["reviewWins"] >= (8 if code == "K1" else 1))
    s["due"] = max(day+1, s["origin"]+p["days"][n]) if n < len(p["days"]) else 0
    return move("Complete")

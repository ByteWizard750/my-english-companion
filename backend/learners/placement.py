"""Small, provisional diagnostic. Never grants mastery."""
from .director import normal

# Stable ID, skill, cue, accepted forms, recommended lesson, prerequisite, reference audio
QUESTIONS = [
    ("order", "Sentence construction", "Put in order • tea / I / drink", ["I drink tea"], "G5", "G1", ""),
    ("routine", "Daily routines", "Every day she ___ to work. (walk)", ["walks"], "G5", "G5", ""),
    ("article", "Articles", "First mention • I need ___ umbrella. (a/an)", ["an"], "G4", "G3", ""),
    ("time", "Time", "Meet me ___ six o’clock. (in/on/at)", ["at"], "G7", "G7", ""),
    ("past", "Past events", "Yesterday I ___ to the market. (go)", ["went"], "G10", "G5", ""),
    ("question", "Questions", "Make a yes/no question • She likes tea.", ["Does she like tea?"], "G9", "G6", ""),
    ("subject", "Agreement", "The box of apples ___ heavy. (is/are)", ["is"], "G14", "G5", ""),
    ("tools", "Kitchen vocabulary", "Which keeps milk cold, a stove or a fridge?", ["fridge", "a fridge", "the fridge", "refrigerator"], "K1", "", ""),
    ("read", "Reading", "Mira left home at seven and reached the clinic at eight. How many hours did the trip take?", ["1", "one", "one hour", "1 hour", "an hour"], "G7", "", ""),
    ("hear", "Listening", "Listen for the meeting day. Enter just the day or skip.", ["Tuesday"], "VW", "", "We planned to meet on Friday, but moved the meeting to Tuesday."),
]


def question(results: dict) -> dict | None:
    for key, skill, cue, _, _, _, audio in QUESTIONS:
        if key not in results:
            return dict(id=key, skill=skill, cue=cue, audio=audio, total=len(QUESTIONS))
    return None


def assess(results: dict, key: str, answer: str) -> None:
    q = question(results)
    if not q or q["id"] != key:
        from rest_framework.exceptions import ValidationError
        raise ValidationError()
    accepted = next(row[3] for row in QUESTIONS if row[0] == key)
    results[key] = normal(answer) in [normal(x) for x in accepted] if answer else None


def recommendation(learner, runs: dict, day: int) -> dict:
    rows = QUESTIONS
    gaps = [q for q in rows if learner.placement.get(q[0]) is False]
    strengths = [q[1] for q in rows if learner.placement.get(q[0]) is True]
    preferred = "K1" if "Cooking" in learner.topics else "G9" if "Conversation" in learner.goals else "G10"
    fallback = "G5" if learner.experience == "Starting" else preferred
    order = list(dict.fromkeys([q[4] for q in gaps] + [fallback] + [q[4] for q in rows]))
    due = [code for code, r in runs.items() if 0 < r["due"] <= day]
    remaining = [code for code in order if not runs.get(code, {}).get("origin")]
    current = learner.current
    if not current or runs.get(current, {}).get("stage") == "Complete":
        current = next((code for code in remaining if code in runs), None) or next(iter(remaining or due or order))
    return dict(next=current, recommended=order[0], strengths=strengths,
                gaps=[q[1] for q in gaps], prerequisites=list(dict.fromkeys(q[5] for q in gaps if q[5])),
                due=due, minutes=learner.minutes, upcoming=[x for x in remaining if x != current][:2])

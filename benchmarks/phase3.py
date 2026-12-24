"""Explicit synthetic development probes only. Run from root. Does not read learner records."""

import base64
import os
import subprocess
from pathlib import Path
from dotenv import load_dotenv
from evaluate import measure as timed


def measure(call):
    data = timed(call)
    if data["status"] != "ok":
        raise SystemExit(data["status"])
    return data["response"], round(data["ms"])


from learners.maya.providers import Sarvam, Gemini, OpenAI, Unavailable
from learners.maya.teaching import teach


def probe():
    if os.environ.get("MAYA_SYNTHETIC_PROBE") != "yes":
        raise SystemExit("Confirm quota before enabling probes")
    load_dotenv(".env")
    if os.getenv("PROBE") == "speech":
        speech = Sarvam()
        for i, (phrase, locale) in enumerate(
            [
                ("Why do we say I went instead of I goed?", "en-IN"),
                ("నేను నిన్న ఇంటికి వెళ్ళాను. ఇది సరైన వాక్యమా?", "te-IN"),
                ("నేను yesterday market కి వెళ్ళాను. How do I say that?", "te-IN"),
            ]
        ):
            audio, t = measure(lambda: speech.speak(phrase, locale))
            wav = subprocess.run(
                [
                    "ffmpeg",
                    "-loglevel",
                    "error",
                    "-i",
                    "pipe:0",
                    "-ar",
                    "16000",
                    "-ac",
                    "1",
                    "-f",
                    "wav",
                    "pipe:1",
                ],
                input=base64.b64decode(audio),
                capture_output=True,
                check=True,
            ).stdout
            if not i and os.getenv("MAYA_FIXTURE"):
                Path(os.environ["MAYA_FIXTURE"]).write_bytes(base64.b64decode(audio))
            transcript, dt = measure(
                lambda: speech.transcribe(wav, "verbatim" if i < 2 else "codemix")
            )
            print(i, t, dt, transcript, flush=True)
            if os.getenv("MAYA_COMPARE_GEMINI") == "yes":
                other, ms = measure(
                    lambda: Gemini().transcribe(
                        base64.b64decode(audio), "verbatim" if i < 2 else "codemix"
                    )
                )
                print("Gemini", ms, other, flush=True)
    else:
        tutor = {"gemini": Gemini, "openai": OpenAI}[os.getenv("PROBE", "gemini")]()
        for message in [
            "Why do we say I went and not I goed?",
            "నేను రోజూ టీ తాగుతాను. Why not she drink tea?",
            "I saw her duck. Is it wrong?",
        ]:
            result, t = measure(
                lambda: teach(
                    tutor,
                    dict(
                        message=message,
                        history=[],
                        scene="Lesson",
                        objective="Introduce yourself",
                        language="Bilingual",
                    ),
                )
            )
            print(t, result)


if __name__ == "__main__":
    try:
        probe()
    except Unavailable as error:
        print("HTTP", error.args[0])
        raise SystemExit(1) from None

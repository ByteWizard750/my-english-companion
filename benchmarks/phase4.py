"""Paired synthetic Sarvam loopback vs Gemini. Never reads microphone or user data."""

import base64
import os
import time
from collections import Counter
from dotenv import load_dotenv
from evaluate import edits, tokens

CASES = [
    ("I goed to work yesterday.", "goed"),
    ("Yesterday I go to the park.", "yesterday i go"),
    ("She is teacher in Pune.", "is teacher"),
    ("We discussed about the movie.", "discussed about"),
    ("He work here every day.", "he work"),
    ("I I want two tickets.", "i i"),
    ("Um I think uh we can leave.", "uh"),
    ("I was ... I mean we were late.", "i was i mean"),
    ("Please prepone our meeting to Monday.", "prepone"),
    ("నేను yesterday market కి వెళ్ళాను.", "yesterday market"),
]


def run():
    if os.getenv("MAYA_SYNTHETIC_PROBE") != "yes":
        raise SystemExit("Confirm free allowances first")
    load_dotenv(".env")
    from learners.maya.providers import Sarvam, Gemini, Unavailable

    speech = Sarvam()
    totals = {speech.stt: Counter(), Gemini.model: Counter()}
    for i, (line, cue) in enumerate(CASES):
        mixed = i == 9
        wav = base64.b64decode(speech.speak(line, "te-IN" if mixed else "en-IN"))
        if os.getenv("MAYA_COMPARE_DIR"):
            from pathlib import Path

            (Path(os.environ["MAYA_COMPARE_DIR"]) / f"{i}.wav").write_bytes(wav)
        ref = tokens(line)
        for engine, name in [(speech, speech.stt), (Gemini(), Gemini.model)]:
            start = time.monotonic()
            try:
                hyp = tokens(engine.transcribe(wav, "codemix" if mixed else "verbatim"))
            except (Unavailable, OSError) as exc:
                print(i, name, type(exc).__name__)
                continue
            ms = round((time.monotonic() - start) * 1000)
            n, s, d, a = edits(ref, hyp)
            ok = f" {cue} " in " " + " ".join(hyp) + " "
            totals[name].update(
                cases=1,
                words=len(ref),
                errors=n,
                missing=d,
                added=a,
                chars=len("".join(ref)),
                cer=edits("".join(ref), "".join(hyp))[0],
                preserved=int(ok),
            )
            print(i, name, ms, ok, " ".join(hyp))
        time.sleep(3)
    print(totals)


if __name__ == "__main__":
    run()

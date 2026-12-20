"""Offline transport fixtures. Install espeakng-loader==0.2.4 in an isolated venv."""

import ctypes as c
import json
import random
import time
import wave
from array import array
from importlib.metadata import version
from pathlib import Path

import espeakng_loader as loader


def render(folder):
    lib = c.CDLL(loader.get_library_path())
    rate = lib.espeak_Initialize(2, 0, str(loader.get_data_path()).encode(), 0)
    if rate <= 0:
        raise RuntimeError("eSpeak initialization failed")
    samples = array("h")

    @c.CFUNCTYPE(c.c_int, c.c_void_p, c.c_int, c.c_void_p)
    def collect(ptr, count, events):
        if ptr and count:
            samples.frombytes(c.string_at(ptr, count * 2))
        return 0

    lib.espeak_SetSynthCallback(collect)
    cases = json.loads(Path(__file__).with_name("cases.json").read_text())
    folder.mkdir(parents=True, exist_ok=True)
    print("espeakng-loader", version("espeakng-loader"), rate, "Hz")
    prompts = dict(cases["speech"])
    for locale, lines in cases["listen"].items():
        for i, line in enumerate(lines):
            prompts[f"listen-{locale}-{i}"] = {"locale": locale, "text": line}
    for key, case in prompts.items():
        samples.clear()
        voice = "te" if case["locale"] == "te-IN" else "en"
        text = case["text"].encode()
        if lib.espeak_SetVoiceByName(voice.encode()):
            raise ValueError(voice)
        start = time.perf_counter()
        status = lib.espeak_Synth(text, len(text) + 1, 0, 1, 0, 1, None, None)
        if status or not any(samples):
            raise ValueError(key)
        print(
            key,
            voice,
            len(samples),
            round(1000 * (time.perf_counter() - start), 2),
            "ms",
        )
        for noisy in (False,) if key.startswith("listen") else (False, True):
            rng = random.Random(42)
            pcm = (
                samples
                if not noisy
                else array(
                    "h",
                    (
                        max(-32768, min(32767, x + rng.randint(-800, 800)))
                        for x in samples
                    ),
                )
            )
            path = folder / (key + ("-noise" if noisy else "") + ".wav")
            with wave.open(str(path), "wb") as out:
                out.setparams((1, 2, rate, 0, "NONE", "NONE"))
                out.writeframes(pcm.tobytes())
            with wave.open(str(path)) as check:
                if check.readframes(len(pcm)) != pcm.tobytes():
                    raise ValueError("PCM round trip failed")


if __name__ == "__main__":
    render(Path(__file__).parent / "private" / "fixtures")

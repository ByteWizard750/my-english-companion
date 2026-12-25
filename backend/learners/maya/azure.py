"""Azure AI Speech Pronunciation Assessment adapters.

- `AzureScripted`: offline JSON normalizer with locale capability gating.
- `AzureSpeech`: live REST transport. Fails closed unless `AZURE_SPEECH_KEY`
  and `AZURE_SPEECH_REGION` are explicitly configured. Never fabricates scores.
"""

import base64
import json
import os
import re

from ..assessment import Measures, Phone, Word, score
from .providers import Unavailable, post


class AzureScripted:
    def normalize(self, payload: dict, locale: str, version: str) -> Measures:
        if (
            locale not in ("en-IN", "en-GB", "en-US")
            or payload.get("RecognitionStatus") != "Success"
            or not payload.get("NBest")
        ):
            raise ValueError("No usable specialist result")
        row = payload["NBest"][0]
        us = locale == "en-US"
        words = []
        for w in row.get("Words", []):
            text = w.get("Word")
            if not isinstance(text, str) or not text.strip():
                continue
            issue = w.get("PronunciationAssessment", w).get("ErrorType")
            phones = tuple(
                Phone(
                    p.get("Phoneme")
                    if us and isinstance(p.get("Phoneme"), str)
                    else None,
                    score(p, "AccuracyScore"),
                )
                for p in w.get("Phonemes", [])
                if isinstance(p, dict)
            )
            words.append(
                Word(
                    text,
                    score(w, "AccuracyScore"),
                    issue
                    if issue in ("Omission", "Insertion", "Mispronunciation")
                    else None,
                    phones,
                )
            )
        return Measures(
            "azure",
            version,
            locale,
            tuple(words),
            score(row, "FluencyScore"),
            score(row, "CompletenessScore"),
            score(row, "ProsodyScore") if us else None,
        )


class AzureSpeech:
    """Short-audio REST adapter (≤ 30 s, 16 kHz mono PCM WAV)."""

    def __init__(self, locale: str = "en-IN", version: str = "rest-v1"):
        if locale not in ("en-IN", "en-GB", "en-US"):
            raise ValueError("Unsupported pronunciation locale")
        self.locale = locale
        self.version = version

    def assess(self, reference: str, recording: bytes) -> dict:
        key = os.getenv("AZURE_SPEECH_KEY", "").strip()
        region = os.getenv("AZURE_SPEECH_REGION", "").strip()
        if not key or not re.fullmatch(r"[a-z0-9-]+", region):
            raise Unavailable(503)
        config = {
            "ReferenceText": reference,
            "GradingSystem": "HundredMark",
            "Granularity": "Phoneme",
            "Dimension": "Comprehensive",
            "EnableMiscue": True,
        }
        if self.locale == "en-US":
            config["EnableProsodyAssessment"] = True
        header = base64.b64encode(json.dumps(config).encode("utf-8")).decode("ascii")
        return post(
            f"{region}.stt.speech.microsoft.com",
            f"/speech/recognition/conversation/cognitiveservices/v1?language={self.locale}&format=detailed",
            {
                "Ocp-Apim-Subscription-Key": key,
                "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
                "Accept": "application/json",
                "Pronunciation-Assessment": header,
            },
            recording,
        )

    def normalize(self, payload: dict) -> Measures:
        return AzureScripted().normalize(payload, self.locale, self.version)

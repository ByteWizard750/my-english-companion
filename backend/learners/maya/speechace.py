"""Speechace Pronunciation Assessment adapter (optional provider).

Uses the documented AP South (Mumbai) endpoint by default (`api5.speechace.com`).
Fails closed unless `SPEECHACE_API_KEY` is explicitly configured.
Never submits PII and never fabricates unsupported scores.
"""

import os
import re
import secrets
from urllib.parse import quote

from ..assessment import Measures, Phone, Word, score
from .providers import Unavailable, post


class SpeechaceScripted:
    """Normalizes Speechace JSON into the provider-independent Measures contract."""

    def normalize(self, payload: dict, locale: str, version: str) -> Measures:
        if payload.get("status") != "success" or "text_score" not in payload:
            raise ValueError("No usable Speechace result")
        text_score = payload["text_score"]
        words = []
        for w in text_score.get("word_score_list", []):
            text = w.get("word")
            if not isinstance(text, str) or not text.strip():
                continue
            phones = tuple(
                Phone(
                    p.get("phone") if isinstance(p.get("phone"), str) else None,
                    score(p, "quality_score"),
                )
                for p in w.get("phone_score_list", [])
                if isinstance(p, dict)
            )
            words.append(
                Word(
                    text,
                    score(w, "quality_score"),
                    None,
                    phones,
                )
            )
        fluency = None
        if isinstance(text_score.get("speechace_score"), dict):
            fluency = score(text_score["speechace_score"], "fluency")
        return Measures(
            "speechace",
            version,
            locale,
            tuple(words),
            fluency,
            None,
            None,
        )


class Speechace:
    """Short-audio multipart REST adapter. Fails closed when unconfigured."""

    def __init__(self, locale: str = "en-us", version: str = "v9"):
        if locale not in ("en-us", "en-gb"):
            raise ValueError("Speechace supports en-us or en-gb")
        self.locale = locale
        self.version = version
        self.host = os.getenv("SPEECHACE_HOST", "api5.speechace.com").strip()

    def assess(self, reference: str, recording: bytes) -> dict:
        key = os.getenv("SPEECHACE_API_KEY", "").strip()
        if not key or not re.fullmatch(r"[a-z0-9.-]+", self.host):
            raise Unavailable(503)
        boundary = secrets.token_hex(18)

        def part(name: str, value: str) -> bytes:
            return (
                f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n'
                f"{value}\r\n"
            ).encode("utf-8")

        body = (
            part("text", reference)
            + (
                f'--{boundary}\r\nContent-Disposition: form-data; name="user_audio_file"; '
                f'filename="turn.wav"\r\nContent-Type: audio/wav\r\n\r\n'
            ).encode("utf-8")
            + recording
            + f"\r\n--{boundary}--\r\n".encode("utf-8")
        )
        return post(
            self.host,
            f"/api/scoring/text/{self.version}/json?key={quote(key, safe='')}&dialect={self.locale}",
            {"Content-Type": f"multipart/form-data; boundary={boundary}"},
            body,
        )

    def normalize(self, payload: dict) -> Measures:
        return SpeechaceScripted().normalize(payload, self.locale, self.version)

"""Offline assessment boundary. Nothing in this module initiates network traffic."""

from dataclasses import dataclass
from typing import Protocol, Callable
import math
from .maya.providers import Assessment


@dataclass(frozen=True)
class Phone:
    name: str | None
    accuracy: float | None


@dataclass(frozen=True)
class Word:
    label: str
    accuracy: float | None
    event: str | None
    phones: tuple[Phone, ...]


@dataclass(frozen=True)
class Measures:
    provider: str
    version: str
    locale: str
    words: tuple[Word, ...]
    fluency: float | None
    coverage: float | None
    prosody: float | None


class Normalizer(Protocol):
    def normalize(self, payload: dict, locale: str, version: str) -> Measures: ...


@dataclass(frozen=True)
class Pipeline:
    adapter: Assessment
    normalize: Normalizer
    validate: Callable[[object], tuple[bytes, int]]
    reference: Callable[[str], str]

    def measure(self, clip: object, script: str, locale: str, version: str) -> Measures:
        wav, _ = self.validate(clip)
        ref = self.reference(script)
        if not ref or len(ref) > 360:
            raise ValueError("Invalid reference")
        raw = self.adapter.assess(ref, wav)
        return self.normalize.normalize(raw, locale, version)


@dataclass(frozen=True)
class Advice:
    source: str
    action: str
    revision: str | None = None


def guidance(
    result: Measures | None,
    reviewed: Callable[[Measures], str | None],
    drills: dict[str, str],
) -> Advice:
    """Only an independently calibrated rule may nominate a corrective drill."""
    topic = reviewed(result) if result else None
    if topic and topic in drills:
        return Advice("educational interpretation", drills[topic], topic)
    return Advice(
        "unverified", "Compare your replay with the model. Assessment unavailable."
    )


def score(row: dict, field: str) -> float | None:
    value = row.get("PronunciationAssessment", row).get(field)
    if type(value) in (int, float) and 0 <= value <= 100 and math.isfinite(value):
        return float(value)
    return None

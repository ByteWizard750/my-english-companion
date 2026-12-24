"""Scripted SDK JSON adapter for offline evaluation only. No SDK or credential needed."""

from ..assessment import Measures, Phone, Word, score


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

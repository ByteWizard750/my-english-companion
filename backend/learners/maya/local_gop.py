"""Optional local Wav2Vec2/HuBERT CTC Goodness of Pronunciation (GOP) adapter.

Implements genuine CTC Viterbi forced alignment (`ctc_forced_align`) against the
expected reference phoneme sequence rather than scoring predicted argmax tokens.
Lazily imports heavy ML dependencies (`torch`, `transformers`) only when
`assess()` is called and fails closed with `Unavailable(503)` when absent.
Never fabricates scores or treats uncalibrated GOP values as validated grades.
"""

import io
import math
import os
import wave
from typing import Sequence

from ..assessment import Measures, Phone, Word
from .providers import Unavailable


def ctc_forced_align(
    log_probs: Sequence[Sequence[float]],
    target_ids: Sequence[int],
    blank_id: int = 0,
) -> list[tuple[int, int, int]]:
    """Align expected `target_ids` to frame-level CTC `log_probs` via Viterbi DP.

    Returns:
        List of `(token_id, start_frame, end_frame_exclusive)` in target order.
    """
    t_len = len(log_probs)
    u_len = len(target_ids)
    if t_len == 0 or u_len == 0:
        raise ValueError("Empty log_probs or target_ids for forced alignment")

    # Extended CTC state sequence: [blank, t0, blank, t1, ..., blank]
    states: list[int] = [blank_id]
    for tid in target_ids:
        states.append(tid)
        states.append(blank_id)
    s_len = len(states)
    neg_inf = float("-inf")

    if t_len < u_len:
        raise ValueError("Audio too short for reference token sequence")

    dp = [[neg_inf] * s_len for _ in range(t_len)]
    bt = [[0] * s_len for _ in range(t_len)]

    dp[0][0] = log_probs[0][states[0]]
    if s_len > 1:
        dp[0][1] = log_probs[0][states[1]]

    for t in range(1, t_len):
        row = log_probs[t]
        prev = dp[t - 1]
        cur = dp[t]
        cur_bt = bt[t]
        for s in range(s_len):
            emit = row[states[s]]
            best_score = prev[s]
            best_prev = s
            if s > 0 and prev[s - 1] > best_score:
                best_score = prev[s - 1]
                best_prev = s - 1
            if (
                s > 1
                and states[s] != blank_id
                and states[s] != states[s - 2]
                and prev[s - 2] > best_score
            ):
                best_score = prev[s - 2]
                best_prev = s - 2
            if best_score > neg_inf:
                cur[s] = best_score + emit
                cur_bt[s] = best_prev

    end_state = s_len - 1
    if s_len > 1 and dp[t_len - 1][s_len - 2] > dp[t_len - 1][end_state]:
        end_state = s_len - 2
    if dp[t_len - 1][end_state] == neg_inf:
        raise ValueError("Forced alignment failed to reach terminal state")

    # Backtrack Viterbi state path
    path = [0] * t_len
    s = end_state
    for t in range(t_len - 1, -1, -1):
        path[t] = s
        s = bt[t][s]

    # Extract contiguous frame spans for each expected non-blank target index
    spans: list[tuple[int, int, int]] = []
    for idx, tid in enumerate(target_ids):
        target_state = 2 * idx + 1
        frames = [t for t, st in enumerate(path) if st == target_state]
        if not frames:
            continue
        spans.append((tid, frames[0], frames[-1] + 1))
    return spans


def compute_gop_scores(
    log_probs: Sequence[Sequence[float]],
    aligned_tokens: Sequence[tuple[int, int, int, str]],
) -> list[tuple[str, float, float]]:
    """Compute per-phoneme CTC Goodness of Pronunciation scores.

    Args:
        log_probs: Frame-level log-probabilities `[T][V]`.
        aligned_tokens: `(token_id, start_frame, end_frame_exclusive, label)`.

    Returns:
        List of `(label, gop_log_diff, uncalibrated_0_100)` tuples.
        `gop_log_diff = mean(log P(target|x_t) - max_q log P(q|x_t))` (<= 0).
    """
    results: list[tuple[str, float, float]] = []
    n_frames = len(log_probs)
    if n_frames == 0:
        return results
    for token_id, start, end, label in aligned_tokens:
        s = max(0, min(start, n_frames - 1))
        e = max(s + 1, min(end, n_frames))
        diffs: list[float] = []
        for t in range(s, e):
            row = log_probs[t]
            if not row or token_id < 0 or token_id >= len(row):
                continue
            diffs.append(row[token_id] - max(row))
        if not diffs:
            continue
        mean_diff = sum(diffs) / len(diffs)
        rel_score = max(0.0, min(100.0, math.exp(mean_diff) * 100.0))
        results.append((label, mean_diff, rel_score))
    return results


def _decode_pcm16_wav(wav_bytes: bytes) -> tuple[list[float], int]:
    """Decode mono 16-bit PCM WAV bytes into normalized float samples in [-1, 1]."""
    import struct

    with wave.open(io.BytesIO(wav_bytes), "rb") as w:
        channels, sampwidth, rate = w.getparams()[:3]
        if channels != 1 or sampwidth != 2:
            raise ValueError("Expected mono 16-bit PCM WAV")
        raw = w.readframes(w.getnframes())
    samples = [v / 32768.0 for (v,) in struct.iter_unpack("<h", raw)]
    return samples, rate


class LocalGOP:
    """Provider-independent local CTC forced-alignment GOP adapter.

    Requires optional ML packages (`torch`, `transformers`, `phonemizer`) and
    system `espeak-ng`. Fails closed with `Unavailable(503)` when absent.
    """

    def __init__(self, model_name: str | None = None, locale: str = "en-IN"):
        self.model_name = model_name or os.getenv(
            "MAYA_GOP_MODEL", "facebook/wav2vec2-lv-60-espeak-cv-ft"
        )
        self.locale = locale
        self._processor = None
        self._model = None

    def _load(self):
        if self._model is not None and self._processor is not None:
            return
        try:
            import torch  # noqa: F401
            from transformers import AutoModelForCTC, AutoProcessor
        except ImportError as exc:
            raise Unavailable(503) from exc
        self._processor = AutoProcessor.from_pretrained(self.model_name)
        self._model = AutoModelForCTC.from_pretrained(self.model_name)
        self._model.eval()

    def _expected_tokens(self, reference: str) -> tuple[list[int], list[str]]:
        try:
            from phonemizer import phonemize
        except ImportError as exc:
            raise Unavailable(503) from exc
        lang = "en-gb" if self.locale.lower() == "en-gb" else "en-us"
        ipa = phonemize(reference, language=lang, backend="espeak", strip=True)
        vocab = self._processor.tokenizer.get_vocab()
        token_ids: list[int] = []
        labels: list[str] = []
        for sym in ipa.split():
            if sym in vocab:
                token_ids.append(vocab[sym])
                labels.append(sym)
        if not token_ids:
            raise ValueError("No reference phonemes matched model vocabulary")
        return token_ids, labels

    def assess(self, reference: str, recording: bytes) -> dict:
        self._load()
        import torch

        samples, rate = _decode_pcm16_wav(recording)
        if rate != 16000:
            raise ValueError("LocalGOP expects 16 kHz audio")
        inputs = self._processor(samples, sampling_rate=16000, return_tensors="pt")
        with torch.inference_mode():
            logits = self._model(**inputs).logits[0]
            log_probs = torch.log_softmax(logits, dim=-1).tolist()
        blank_id = getattr(self._processor.tokenizer, "pad_token_id", 0) or 0
        target_ids, labels = self._expected_tokens(reference)
        raw_spans = ctc_forced_align(log_probs, target_ids, blank_id=blank_id)
        aligned = [
            (tid, s, e, lbl) for (tid, s, e), lbl in zip(raw_spans, labels)
        ]
        gop = compute_gop_scores(log_probs, aligned)
        return {
            "provider": "local_gop",
            "alignment": "ctc_forced_alignment",
            "model": self.model_name,
            "locale": self.locale,
            "reference": reference,
            "calibrated": False,
            "phones": [
                {"phoneme": lbl, "gop_log_diff": diff, "score": sc}
                for lbl, diff, sc in gop
            ],
        }

    def normalize(self, payload: dict) -> Measures:
        if payload.get("provider") != "local_gop":
            raise ValueError("Invalid local_gop payload")
        phones = tuple(
            Phone(
                p.get("phoneme") if isinstance(p.get("phoneme"), str) else None,
                float(p["score"])
                if isinstance(p.get("score"), (int, float))
                and 0 <= p["score"] <= 100
                else None,
            )
            for p in payload.get("phones", [])
            if isinstance(p, dict)
        )
        word_label = str(payload.get("reference") or "").strip() or "utterance"
        return Measures(
            "local_gop",
            str(payload.get("model") or self.model_name),
            str(payload.get("locale") or self.locale),
            (Word(word_label, None, None, phones),),
            None,
            None,
            None,
        )

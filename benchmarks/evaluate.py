"""Score offline JSONL response envelopes. No network or credential access."""

import argparse
import json
import math
import statistics
import time
import unicodedata
from collections import Counter, defaultdict
from datetime import UTC, datetime
from pathlib import Path

CASES = json.loads(Path(__file__).with_name("cases.json").read_text())
META = [
    "provider",
    "model",
    "version",
    "region",
    "locale",
    "config",
    "date",
    "task",
    "case",
    "trial",
]


def measure(call):
    """Wrap an authorised callable with its own transport deadline."""
    start = time.perf_counter()
    result = {"date": datetime.now(UTC).isoformat()}
    try:
        result.update(response=call(), status="ok")
    except TimeoutError:
        result["status"] = "timeout"
    except (OSError, ValueError, RuntimeError):
        result["status"] = "error"
    result["ms"] = (time.perf_counter() - start) * 1000
    return result


def edits(ref, hyp):
    """Levenshtein counts as (total, substitutions, deletions, insertions)."""
    prev = [(i, 0, 0, i) for i in range(len(hyp) + 1)]
    for i, a in enumerate(ref, 1):
        row = [(i, 0, i, 0)]
        for j, b in enumerate(hyp, 1):

            def add(cell, kind):
                out = list(cell)
                out[0] += 1
                out[kind] += 1
                return tuple(out)

            row.append(
                prev[j - 1]
                if a == b
                else min(add(prev[j - 1], 1), add(prev[j], 2), add(row[-1], 3))
            )
        prev = row
    return prev[-1]


def tokens(text):
    return "".join(
        " " if unicodedata.category(c).startswith("P") else c
        for c in unicodedata.normalize("NFC", text.casefold())
    ).split()


def transcript(provider, data):
    if provider == "azure":
        return data["NBest"][0]["Lexical"]
    if provider == "google":
        return " ".join(r["alternatives"][0]["transcript"] for r in data["results"])
    if provider == "sarvam":
        return data["transcript"]
    if provider == "openai":
        return data["text"]
    raise ValueError("unsupported provider")


def speech(case, text):
    ref, hyp = tokens(case["text"]), tokens(text)
    n, sub, missing, extra = edits(ref, hyp)
    a, b = "".join(ref), "".join(hyp)
    out = {
        "words": len(ref),
        "substitutions": sub,
        "missing": missing,
        "insertions": extra,
        "wer": n / len(ref),
        "cer": edits(a, b)[0] / len(a),
    }
    for field in ("fillers", "switch"):
        if field in case:
            hits = Counter(case[field]) & Counter(hyp)
            out[field + "_recall"] = hits.total() / len(case[field])
    if "rewrite" in case:
        out["rewrite_suspected"] = case["rewrite"] in hyp and "go" not in hyp
    return out


def tutor(provider, data, expected):
    try:
        raw = {
            "openai": lambda: data["choices"][0]["message"]["content"],
            "google": lambda: data["candidates"][0]["content"]["parts"][-1]["text"],
            "anthropic": lambda: next(
                p["text"] for p in data["content"] if p["type"] == "text"
            ),
        }[provider]()
        answer = json.loads(raw)
        action = answer["action"]
        if (
            action not in {"correct", "keep", "clarify", "teach", "reply"}
            or not isinstance(answer["reply"], str)
            or not answer["reply"].strip()
        ):
            raise ValueError()
    except (KeyError, IndexError, StopIteration, ValueError, TypeError):
        return {"schema_valid": False}
    return {
        "schema_valid": True,
        "action_match": action == expected,
        "false_correction": action == "correct" if expected == "keep" else None,
    }


def assessment(data, reference, labels=None):
    words = data["NBest"][0]["Words"]

    def detail(obj):
        return obj.get("PronunciationAssessment", obj)

    def observed(obj):
        return type(detail(obj).get("AccuracyScore")) in (int, float)

    count = len(tokens(reference))
    result = {
        "reference_words": count,
        "returned_words": len(words),
        "scored_words": sum(map(observed, words)),
        "words_with_phone_scores": sum(
            any(map(observed, w.get("Phonemes", []))) for w in words
        ),
        "fluency_available": type(detail(data["NBest"][0]).get("FluencyScore"))
        in (int, float),
    }
    result["word_coverage"] = result["scored_words"] / len(words) if words else None
    result["phone_coverage"] = (
        result["words_with_phone_scores"] / len(words) if words else None
    )
    if labels is None:
        return result
    # External reviewers align each reference position to a returned word index.
    if len(labels) != count:
        raise ValueError("labels must cover all positions")
    aligned = [i for i, _ in labels if i is not None]
    if len(set(aligned)) != len(aligned):
        raise ValueError("duplicate word alignment")
    pairs = []
    for index, label in labels:
        if label not in {"intelligible", "meaning_change", "unclear", "omission"}:
            raise ValueError("unknown human judgement")
        if index is None or label in {"unclear", "omission"}:
            continue
        if type(index) is not int or not 0 <= index < len(words):
            raise ValueError("invalid alignment")
        flag = detail(words[index]).get("ErrorType")
        if flag in {"None", "Mispronunciation"}:
            pairs.append((label == "meaning_change", flag == "Mispronunciation"))

    def rate(values):
        return sum(values) / len(values) if values else None

    result.update(
        judged=len(pairs),
        false_rate=rate([f for e, f in pairs if not e]),
        miss_rate=rate([not f for e, f in pairs if e]),
        agreement=rate([e == f for e, f in pairs]),
    )
    return result


def score(row):
    out = {key: row[key] for key in META}
    if not all(out.values()) or not isinstance(row["config"], dict):
        raise ValueError("missing metadata")
    datetime.fromisoformat(row["date"])
    for key in ("ms", "usd"):
        value = row.get(key)
        if value is None and key == "usd":
            continue
        if type(value) not in (int, float) or not math.isfinite(value) or value < 0:
            raise ValueError(key)
    out.update(ms=row["ms"], usd=row.get("usd"), status=row["status"])
    if row["status"] in {"timeout", "error", "unsupported"}:
        return out
    if row["status"] != "ok":
        raise ValueError("unknown status")
    task, key, provider = row["task"], row["case"], row["provider"]
    data = row.get("response")
    if task == "speech":
        out.update(speech(CASES[task][key], transcript(provider, data)))
    elif task == "tutor":
        out.update(tutor(provider, data, CASES[task][key][1]))
    elif task == "drills" and provider == "azure":
        if key not in CASES["drills"] or row["locale"] not in {
            "en-IN",
            "en-US",
            "en-GB",
        }:
            raise ValueError("drill or locale")
        out.update(assessment(data, key, row.get("labels")))
    elif task == "listen" and key in CASES["listen"][row["locale"]]:
        out["ratings"] = row.get("ratings")
    else:
        raise ValueError("unsupported task")
    return out


def compare(rows):
    groups = defaultdict(list)
    for row in rows:
        group = {k: row[k] for k in META if k not in ("case", "trial", "date")}
        groups[json.dumps(group, sort_keys=True)].append(row)
    for group, records in groups.items():
        times = sorted(r["ms"] for r in records if r["status"] == "ok")
        costs = [r["usd"] for r in records]
        summary = {
            "group": json.loads(group),
            "attempts": len(records),
            "statuses": Counter(r["status"] for r in records),
            "median_ms": statistics.median(times) if times else None,
            "p95_ms": times[math.ceil(0.95 * len(times)) - 1] if times else None,
            "total_usd": sum(costs) if None not in costs else None,
        }
        for metric in (
            "word_coverage",
            "phone_coverage",
            "fluency_available",
            "false_rate",
            "miss_rate",
            "agreement",
            "wer",
            "cer",
            "action_match",
            "schema_valid",
            "false_correction",
            "fillers_recall",
            "switch_recall",
            "rewrite_suspected",
        ):
            values = [r[metric] for r in records if r.get(metric) is not None]
            if values:
                summary[metric] = {
                    "macro_mean": statistics.mean(values),
                    "n": len(values),
                }
        yield summary


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("file", type=Path)
    parser.add_argument("--provider", action="append")
    args = parser.parse_args()
    rows = []
    for line in args.file.read_text().splitlines():
        record = json.loads(line)
        if not args.provider or record["provider"] in args.provider:
            rows.append(score(record))
    if not rows:
        parser.error("no matching cases")
    print(
        json.dumps(
            {"results": rows, "summary": list(compare(rows))},
            ensure_ascii=False,
            allow_nan=False,
            indent=2,
        )
    )

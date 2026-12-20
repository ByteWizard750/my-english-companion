import json
import unittest

import evaluate as ev


class TestOffline(unittest.TestCase):
    def test_edits_and_unicode(self):
        self.assertEqual(ev.edits(["a", "b"], ["c"]), (2, 1, 1, 0))
        self.assertEqual(ev.edits([], ["a"]), (1, 0, 0, 1))
        for case in ev.CASES["speech"].values():
            result = ev.speech(case, case["text"] + "!")
            self.assertEqual((result["wer"], result["cer"]), (0, 0))

    def test_recognition(self):
        text = "Yesterday I went to the market"
        for provider, data in [
            ("azure", {"NBest": [{"Lexical": text}]}),
            ("google", {"results": [{"alternatives": [{"transcript": text}]}]}),
            ("sarvam", {"transcript": text}),
            ("openai", {"text": text}),
        ]:
            metrics = ev.speech(
                ev.CASES["speech"]["err"], ev.transcript(provider, data)
            )
            self.assertTrue(metrics["rewrite_suspected"])
            self.assertAlmostEqual(metrics["wer"], 1 / 6)
        self.assertEqual(
            ev.speech(ev.CASES["speech"]["mix"], "రేపు ఎప్పుడు")["switch_recall"], 0
        )
        self.assertEqual(
            ev.speech(ev.CASES["speech"]["pause"], "I need a ticket")["missing"], 2
        )

    def test_tutor(self):
        raw = json.dumps({"action": "correct", "reply": "test"})
        for provider, data in [
            ("openai", {"choices": [{"message": {"content": raw}}]}),
            ("google", {"candidates": [{"content": {"parts": [{"text": raw}]}}]}),
            ("anthropic", {"content": [{"type": "text", "text": raw}]}),
        ]:
            self.assertTrue(ev.tutor(provider, data, "keep")["false_correction"])
            self.assertFalse(ev.tutor(provider, {}, "correct")["schema_valid"])

    def test_no_score_from_confidence(self):
        data = {"NBest": [{"Words": [{"Confidence": 0.9}]}]}
        result = ev.assessment(data, "water")
        self.assertEqual(result["words_with_phone_scores"], 0)
        self.assertEqual(result["scored_words"], 0)
        self.assertNotIn("agreement", result)
        with self.assertRaises(ValueError):
            ev.assessment(data, "water", [])

    def test_failure_and_unknown_cost(self):
        def fail():
            raise TimeoutError("private")

        timed = ev.measure(fail)
        self.assertNotIn("private", str(timed))
        row = {
            "provider": "google",
            "model": "test",
            "version": "fixture",
            "region": "local",
            "locale": "te-IN",
            "config": {"test": True},
            "task": "speech",
            "case": "te",
            "trial": 1,
        }
        success = ev.score(
            dict(
                row,
                **ev.measure(
                    lambda: {
                        "results": [
                            {
                                "alternatives": [
                                    {"transcript": ev.CASES["speech"]["te"]["text"]}
                                ]
                            }
                        ]
                    }
                ),
            )
        )
        result = next(ev.compare([ev.score(dict(row, **timed)), success]))
        self.assertEqual(result["statuses"]["timeout"], 1)
        self.assertIsNone(result["total_usd"])
        self.assertEqual(result["wer"], {"macro_mean": 0, "n": 1})

    def test_synthetic_only(self):
        self.assertEqual(len(ev.CASES["tutor"]), 14)
        self.assertEqual(set(ev.CASES["listen"]), {"en-IN", "te-IN"})
        self.assertTrue(all(isinstance(s, str) for s in ev.CASES["drills"]))

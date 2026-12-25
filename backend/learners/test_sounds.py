from uuid import uuid4
from datetime import timedelta
from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from .models import Learner, MayaUsage
from .sounds import overview
from unittest.mock import patch
from .maya.azure import AzureScripted, AzureSpeech
from .maya.speechace import Speechace, SpeechaceScripted
from .maya.local_gop import LocalGOP, compute_gop_scores, ctc_forced_align
from .maya.assessment_registry import get_assessment_adapter
from .maya.providers import Unavailable
from .assessment import guidance


class StudioTests(TestCase):
    def setUp(self):
        self.row = Learner.objects.create(
            user=get_user_model().objects.create_user("lab"), step=4
        )
        self.client.force_login(self.row.user)
        self.url = "/api/v1/sounds"

    def send(self, **data):
        self.row.refresh_from_db()
        self.body = dict(
            data=data, requestId=str(uuid4()), version=3, revision=self.row.revision
        )
        return self.client.post(self.url, self.body, content_type="application/json")

    def test_isolation(self):
        for data in [
            dict(topic="th", score=40),
            dict(topic="anything"),
            dict(topic="th", choice=True),
            dict(topic="th", audio="fake"),
        ]:
            self.assertEqual(self.send(**data).status_code, 400)
        protected = Client(enforce_csrf_checks=True)
        protected.force_login(self.row.user)
        self.assertEqual(
            protected.post(
                self.url, self.body, content_type="application/json"
            ).status_code,
            403,
        )
        self.send(topic="th")
        self.client.post(self.url, self.body, content_type="application/json")
        self.assertEqual(overview(self.row)["th"]["guided"], 1)
        other = Learner.objects.create(
            user=get_user_model().objects.create_user("other"), step=4
        )
        self.client.force_login(other.user)
        self.assertEqual(
            self.client.get("/api/v1/session").json()["learner"]["sounds"]["th"][
                "guided"
            ],
            0,
        )
        self.assertEqual(self.send(topic="th", learner=self.row.pk).status_code, 409)
        self.assertFalse(other.learningevent_set.exists())

    def test_recall(self):
        def check(miss=0):
            x = self.send(
                topic="th", choice=overview(self.row)["th"]["target"] ^ miss
            ).json()
            return x["sounds"]["th"]["due"] - x["day"]

        self.assertEqual(check(), 1)
        self.assertEqual(check(), 1)
        for e in self.row.learningevent_set.all():
            e.created -= timedelta(days=1)
            e.save()
        self.assertEqual(check(), 3)
        self.assertEqual(check(1), 1)
        self.assertFalse(self.row.progress_set.exists())

    @override_settings(
        MAYA_TEST_USER="lab", MAYA_SPEECH=True, MAYA_DEV_PROVIDER_MONTH={"sarvam": 0}
    )
    def test_quota_and_consent(self):
        def submit(op, payload):
            return self.client.post(
                "/api/v1/maya",
                dict(id=str(uuid4()), operation=op, synthetic=True, data=payload),
                content_type="application/json",
            ).status_code

        self.assertEqual(submit("hear", dict(wav="", mode="verbatim")), 400)
        self.assertEqual(submit("speak", dict(text="Hello", language="en-IN")), 429)
        self.assertFalse(MayaUsage.objects.exists())

    @override_settings(MAYA_TEST_USER="lab", MAYA_SPEECH=True, MAYA_DEV_SARVAM_PAISE=1)
    def test_cost_reservation(self):
        MayaUsage.objects.create(
            learner=self.row,
            reference=uuid4(),
            operation="speak",
            provider="sarvam",
            input_units=3,
        )
        response = self.client.post(
            "/api/v1/maya",
            dict(
                id=str(uuid4()),
                operation="speak",
                synthetic=True,
                data=dict(text="Hi", language="en-IN"),
            ),
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 429)
        self.assertEqual(MayaUsage.objects.count(), 1)

    def test_missing_scores(self):
        adapter = AzureScripted()
        with self.assertRaises(ValueError):
            adapter.normalize({"RecognitionStatus": "NoMatch"}, "en-IN", "test")
        raw = dict(
            RecognitionStatus="Success",
            NBest=[
                dict(
                    ProsodyScore=70,
                    Words=[
                        dict(
                            Word="think",
                            Confidence=0.99,
                            Phonemes=[dict(Phoneme="θ", AccuracyScore=0)],
                        )
                    ],
                )
            ],
        )
        for locale in ("en-IN", "en-GB", "en-US"):
            m = adapter.normalize(raw, locale, "fixture")
            self.assertIsNone(m.words[0].accuracy)
            self.assertEqual(m.words[0].phones[0].accuracy, 0)
            self.assertEqual(m.prosody, 70 if locale == "en-US" else None)
            self.assertEqual(
                m.words[0].phones[0].name, "θ" if locale == "en-US" else None
            )
            self.assertIsNone(guidance(m, lambda x: None, {}).revision)

    def test_azure_live_adapter_fails_closed_and_gates_locales(self):
        with self.assertRaises(ValueError):
            AzureSpeech("fr-FR")
        with patch.dict("os.environ", {}, clear=True):
            with self.assertRaises(Unavailable):
                AzureSpeech("en-IN").assess("think", b"RIFF")
        sample = dict(
            RecognitionStatus="Success",
            NBest=[
                dict(
                    ProsodyScore=82,
                    FluencyScore=78,
                    CompletenessScore=100,
                    Words=[
                        dict(
                            Word="think",
                            PronunciationAssessment=dict(
                                AccuracyScore=88, ErrorType="None"
                            ),
                            Phonemes=[dict(Phoneme="θ", AccuracyScore=84)],
                        )
                    ],
                )
            ],
        )
        with (
            patch.dict(
                "os.environ",
                {"AZURE_SPEECH_KEY": "test-key", "AZURE_SPEECH_REGION": "centralindia"},
                clear=True,
            ),
            patch("learners.maya.azure.post", return_value=sample) as mock_post,
        ):
            in_adapter = AzureSpeech("en-IN")
            raw_in = in_adapter.assess("think", b"RIFF")
            m_in = in_adapter.normalize(raw_in)
            self.assertIsNone(m_in.prosody)
            self.assertIsNone(m_in.words[0].phones[0].name)
            self.assertEqual(m_in.words[0].accuracy, 88)
            in_url = mock_post.call_args[0][1]
            self.assertIn("language=en-IN", in_url)

            us_adapter = AzureSpeech("en-US")
            raw_us = us_adapter.assess("think", b"RIFF")
            m_us = us_adapter.normalize(raw_us)
            self.assertEqual(m_us.prosody, 82)
            self.assertEqual(m_us.words[0].phones[0].name, "θ")
            us_url = mock_post.call_args[0][1]
            self.assertIn("language=en-US", us_url)

    def test_speechace_adapter_and_registry(self):
        with self.assertRaises(ValueError):
            Speechace("en-in")
        with patch.dict("os.environ", {}, clear=True):
            with self.assertRaises(Unavailable):
                Speechace("en-us").assess("think", b"RIFF")
        sample = dict(
            status="success",
            text_score=dict(
                speechace_score=dict(fluency=81),
                word_score_list=[
                    dict(
                        word="think",
                        quality_score=86,
                        phone_score_list=[dict(phone="th", quality_score=82)],
                    )
                ],
            ),
        )
        m = SpeechaceScripted().normalize(sample, "en-us", "v9")
        self.assertEqual(m.provider, "speechace")
        self.assertEqual(m.fluency, 81)
        self.assertIsNone(m.prosody)
        self.assertIsNone(m.coverage)
        self.assertEqual(m.words[0].accuracy, 86)
        self.assertEqual(m.words[0].phones[0].name, "th")
        self.assertEqual(m.words[0].phones[0].accuracy, 82)
        with self.assertRaises(ValueError):
            SpeechaceScripted().normalize({"status": "error"}, "en-us", "v9")

        with override_settings(MAYA_ASSESSMENT_PROVIDER=""):
            self.assertIsNone(get_assessment_adapter())
        with override_settings(
            MAYA_ASSESSMENT_PROVIDER="speechace", MAYA_ASSESSMENT_LOCALE="en-gb"
        ):
            a = get_assessment_adapter()
            self.assertIsInstance(a, Speechace)
            self.assertEqual(a.locale, "en-gb")
        with override_settings(
            MAYA_ASSESSMENT_PROVIDER="azure", MAYA_ASSESSMENT_LOCALE="en-IN"
        ):
            a = get_assessment_adapter()
            self.assertIsInstance(a, AzureSpeech)
            self.assertEqual(a.locale, "en-IN")
        with override_settings(MAYA_ASSESSMENT_PROVIDER="unknown"):
            self.assertIsNone(get_assessment_adapter())

    def test_local_gop_math_normalization_and_registry(self):
        # Frame 0-1: token 1 is argmax (-0.05 vs -2.5); token 2 is weak (-2.5 vs -0.05)
        log_probs = [
            [-3.0, -0.05, -2.5],
            [-3.0, -0.05, -2.5],
            [-3.0, -2.5, -0.05],
        ]
        # Canonical hit on token 1 across frames 0..2, substitution mismatch on token 2 at frame 0..1
        scores = compute_gop_scores(
            log_probs,
            [(1, 0, 2, "θ"), (2, 0, 1, "s"), (2, 2, 3, "ɪ")],
        )
        self.assertEqual([s[0] for s in scores], ["θ", "s", "ɪ"])
        self.assertAlmostEqual(scores[0][1], 0.0, places=5)
        self.assertAlmostEqual(scores[0][2], 100.0, places=4)
        self.assertLess(scores[1][1], -2.0)
        self.assertLess(scores[1][2], 15.0)
        self.assertAlmostEqual(scores[2][2], 100.0, places=4)

        adapter = LocalGOP(locale="en-IN")
        normalized = adapter.normalize(
            {
                "provider": "local_gop",
                "model": "test-model",
                "locale": "en-IN",
                "reference": "think",
                "phones": [{"phoneme": "θ", "score": 92.5}],
            }
        )
        self.assertEqual(normalized.provider, "local_gop")
        self.assertIsNone(normalized.prosody)
        self.assertIsNone(normalized.fluency)
        self.assertEqual(normalized.words[0].phones[0].name, "θ")
        self.assertEqual(normalized.words[0].phones[0].accuracy, 92.5)

        with override_settings(
            MAYA_ASSESSMENT_PROVIDER="local_gop", MAYA_ASSESSMENT_LOCALE="en-IN"
        ):
            selected = get_assessment_adapter()
            self.assertIsInstance(selected, LocalGOP)
            # Fail closed when optional torch/transformers stack is absent
            with patch.dict("sys.modules", {"torch": None, "transformers": None}):
                with self.assertRaises(Unavailable):
                    selected.assess("think", b"RIFF")

        # Genuine CTC forced alignment against expected token EVEN when argmax disagrees:
        # blank=0, /θ/=1, /s/=2. Frames 0-1 predict /s/ (2), frames 2-3 predict blank (0).
        mismatch_lp = [
            [-4.0, -3.0, -0.05],
            [-4.0, -3.0, -0.05],
            [-0.05, -4.0, -4.0],
            [-0.05, -4.0, -4.0],
        ]
        # Align expected /θ/ (1) -> still gets forced onto the speech frames, then GOP is low!
        forced = ctc_forced_align(mismatch_lp, [1], blank_id=0)
        self.assertEqual(len(forced), 1)
        tid, start, end = forced[0]
        self.assertEqual(tid, 1)
        gop_mismatch = compute_gop_scores(mismatch_lp, [(tid, start, end, "θ")])
        self.assertLess(gop_mismatch[0][1], -2.0)
        self.assertLess(gop_mismatch[0][2], 15.0)
        with self.assertRaises(ValueError):
            ctc_forced_align(mismatch_lp, [], blank_id=0)

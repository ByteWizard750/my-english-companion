from unittest.mock import patch
from uuid import uuid4
from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from .models import Learner, MayaUsage
from .maya.teaching import LIMITS
from .maya.providers import Unavailable


@override_settings(MAYA_TEST_USER="fiction", MAYA_TUTOR="gemini", MAYA_SPEECH=True)
class MayaTests(TestCase):
    def setUp(self):
        u = get_user_model().objects.create_user("fiction")
        self.row = Learner.objects.create(user=u, step=4)
        self.client.force_login(u)
        self.request = dict(
            id=str(uuid4()),
            operation="ask",
            synthetic=True,
            data=dict(
                scene="Lesson",
                history=[],
                lesson="1.1.1",
                message="Why went?",
                corrections="Now",
                review=False,
            ),
        )
        self.result = {k: "" for k in LIMITS}
        self.result.update(
            kind="rule",
            example="I went.",
            title="Past",
            say="Go changes to went.",
            followUp="Where?",
        )
        self.url = "/api/v1/maya"

    def post(self):
        return self.client.post(self.url, self.request, content_type="application/json")

    @patch("learners.maya.api.Gemini.respond")
    def test_read_only(self, mock):
        mock.return_value = (self.result, 22, 10)
        response = self.post()
        self.assertEqual(response.status_code, 200)
        self.assertIn("no-store", response["Cache-Control"])
        self.assertEqual(self.post().status_code, 409)
        self.assertEqual(mock.call_count, 1)
        self.assertEqual(MayaUsage.objects.get().input_units, 22)
        self.assertFalse(self.row.progress_set.exists())
        self.assertFalse(self.row.learningevent_set.exists())
        self.assertNotIn("name", mock.call_args.args[1])
        self.assertNotIn("Why went", str(MayaUsage.objects.values().first()))

    def test_policy(self):
        protected = Client(enforce_csrf_checks=True)
        protected.force_login(self.row.user)
        self.assertEqual(
            protected.post(
                self.url, self.request, content_type="application/json"
            ).status_code,
            403,
        )
        self.client.force_login(get_user_model().objects.create_user("different"))
        self.assertEqual(self.post().status_code, 403)
        self.client.logout()
        self.assertEqual(self.post().status_code, 403)

    def test_invalid(self):
        for k, v in [
            ("lesson", "3.8.1"),
            ("history", [{}] * 5),
            ("account", 1),
            ("message", "a@b"),
            ("review", True),
        ]:
            with patch.dict(self.request["data"], {k: v}):
                self.assertEqual(self.post().status_code, 400)
        for wav in ["", "a" * 861000, "YWFhYQ==", "***"]:
            self.request.update(operation="hear", data={"wav": wav, "mode": "codemix"})
            self.assertEqual(self.post().status_code, 400)
        self.assertFalse(MayaUsage.objects.exists())

    @patch("learners.maya.api.Gemini.respond")
    def test_failure(self, mock):
        mock.side_effect = [
            TimeoutError(),
            Unavailable(429),
            ({**self.result, "kind": "award"}, 1, 1),
            ({**self.result, "say": "<script>"}, 1, 1),
        ]
        for code in [504, 429, 502, 502]:
            self.request["id"] = str(uuid4())
            self.assertEqual(self.post().status_code, code)
        self.assertFalse(self.row.progress_set.exists())

    def test_throttle(self):
        for _ in range(15):
            MayaUsage.objects.create(
                learner=self.row, reference=uuid4(), operation="ask"
            )
        self.assertEqual(self.post().status_code, 429)

    @patch("learners.maya.api.Gemini.respond")
    def test_review_ignores_lesson_and_rejects_wrong_evidence(self, mock):
        self.request["data"].update(
            history=[dict(user="A blue jacket please", maya="Try it on.")],
            scene="Shopping",
            review=True,
        )
        mock.return_value = (
            {**self.result, "kind": "review", "quote": "Try it on."},
            1,
            1,
        )
        self.assertEqual(self.post().status_code, 502)
        context = mock.call_args.args[1]
        self.assertNotIn("objective", context)
        self.assertNotIn("maya", context["history"][0])

    @override_settings(MAYA_RECOGNIZER="gemini")
    @patch("learners.maya.api.Sarvam.transcribe")
    @patch("learners.maya.api.Gemini.transcribe", return_value="I goed.")
    def test_speech_separation(self, google, sarvam):
        import wave, io, base64

        wav = io.BytesIO()
        with wave.open(wav, "wb") as f:
            f.setparams((1, 2, 16000, 0, "NONE", "NONE"))
            f.writeframes(b"\x00\x01" * 8000)
        self.request.update(
            operation="hear",
            data={
                "consent": True,
                "mode": "verbatim",
                "wav": base64.b64encode(wav.getvalue()).decode(),
            },
        )
        self.assertEqual(self.post().json()["result"], {"transcript": "I goed."})
        google.assert_called_once()
        sarvam.assert_not_called()
        self.assertEqual(MayaUsage.objects.get().input_units, 500)

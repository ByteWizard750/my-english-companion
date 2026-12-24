from uuid import uuid4
from datetime import timedelta
from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from .models import Learner, MayaUsage
from .sounds import overview
from .maya.azure import AzureScripted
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

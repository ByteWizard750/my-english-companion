import json
from datetime import datetime, timezone, timedelta
from pathlib import Path
from secrets import token_urlsafe
from unittest.mock import patch
from uuid import uuid4

from django.contrib.auth import get_user_model
from django.contrib.sessions.models import Session
from django.core.management import call_command, CommandError
from django.test import TestCase, Client, override_settings

from .director import INITIAL, local_day, transition
from .models import Learner, Curriculum, LearningEvent, Progress

BASE = "/api/v1/"


@override_settings(PASSWORD_HASHERS=["django.contrib.auth.hashers.MD5PasswordHasher"])
class SecurityTests(TestCase):
    def setUp(self):
        self.password = token_urlsafe()
        self.user = get_user_model().objects.create_user("synthetic", password=self.password)
        self.client = Client(enforce_csrf_checks=True)
        self.token = self.client.get(BASE+"session").json()["csrf"]
        self.credentials = dict(username=self.user.username, password=self.password)

    def post(self, path, data):
        return self.client.post(BASE+path, data, content_type="application/json", HTTP_X_CSRFTOKEN=self.token)

    def login(self):
        result = self.post("login", self.credentials)
        self.assertEqual(result.status_code, 200)
        self.token = result.json()["csrf"]

    def test_csrf_rotation_and_logout(self):
        self.assertEqual(self.client.post(BASE+"login", self.credentials, content_type="application/json").status_code, 403)
        old = self.token
        self.login()
        self.assertNotEqual(old, self.token)
        self.assertEqual(self.client.post(BASE+"logout", {}, content_type="application/json").status_code, 403)
        self.assertTrue(self.client.cookies["sessionid"]["httponly"])
        self.assertEqual(self.post("logout", {}).status_code, 200)
        self.assertIsNone(self.client.get(BASE+"session").json()["learner"])

    def test_private_and_expired(self):
        self.assertEqual(self.client.get(BASE+"curriculum").status_code, 403)
        self.login()
        for url in ("session", "curriculum"):
            res = self.client.get(BASE+url)
            self.assertIn("no-store", res.headers["Cache-Control"])
            self.assertEqual(res.status_code, 200)
        Session.objects.update(expire_date=datetime.now(timezone.utc)-timedelta(seconds=10))
        self.assertIsNone(self.client.get(BASE+"session").json()["learner"])
        self.assertEqual(self.post("events", {}).status_code, 403)

    def test_login_rate_limit(self):
        for _ in range(8):
            self.assertEqual(self.post("login", dict(self.credentials, password=token_urlsafe())).status_code, 401)
        self.assertEqual(self.post("login", self.credentials).status_code, 429)

    def test_password_validation(self):
        with patch("learners.management.commands.createlearner.getpass", return_value="1234"):
            with self.assertRaises(CommandError):
                call_command("createlearner", "uncreated")

    def change(self, area, data, **updates):
        learner = Learner.objects.get(user=self.user)
        body = dict(requestId=str(uuid4()), version=3, revision=learner.revision, data=data)
        return self.post(area, {**body, **updates})

    def test_onboarding_and_placement(self):
        self.login()
        for zone in ("Wrong/Zone", ""):
            self.assertEqual(self.change("onboarding", dict(name="Test", native="Telugu", zone=zone)).status_code, 400)
        self.assertEqual(self.change("events", dict(type="begin", lesson="G5")).status_code, 400)
        self.change("onboarding", dict(name="Test", native="Telugu", zone="Asia/Kolkata"))
        self.assertEqual(self.client.get(BASE+"session").json()["learner"]["step"], 1)
        self.change("onboarding", dict(confidence="Building", experience="Intermediate", goals=["Grammar"]))
        response = self.change("onboarding", dict(minutes=15, topics=["Cooking"], interests="", mode="Bilingual", teaching="English"))
        self.assertEqual(response.json()["step"], 3)
        self.assertEqual(self.change("placement", {"id":"past","answer":"went"}).status_code, 400)
        for text in ["I drink tea","walks","a","at","went","Does she like tea?","is","fridge","one hour",""]:
            response = self.change("placement", dict(id=response.json()["question"]["id"],answer=text))
        self.assertEqual(response.json()["plan"]["recommended"], "G4")
        self.assertEqual(response.json()["plan"]["gaps"], ["Articles"])
        self.assertEqual(self.change("start", dict(lesson="G22")).status_code, 400)
        self.assertEqual(self.change("start", dict(lesson="G10")).json()["plan"]["next"], "G10")
        self.assertEqual(self.change("profile", dict(minutes=180)).status_code, 400)
        self.assertEqual(self.change("profile", dict(step=0)).status_code, 400)

    def test_isolation_and_duplicates(self):
        self.login()
        Learner.objects.filter(user=self.user).update(step=4)
        other = Learner.objects.create(user=get_user_model().objects.create_user("second"))
        data = dict(type="begin", lesson="G5")
        self.assertEqual(self.change("events", dict(data, learner=other.pk)).status_code, 400)
        key = str(uuid4())
        for _ in range(2):
            result = self.change("events", data, requestId=key, revision=0)
            self.assertEqual(result.status_code, 200)
        self.assertEqual(LearningEvent.objects.count(), 1)
        self.assertEqual(self.change("events", data, revision=0).status_code, 409)
        self.assertEqual(self.change("events", dict(type="complete",lesson="G5")).status_code, 400)
        self.assertFalse(other.progress_set.exists())
        self.client.force_login(other.user)
        self.assertEqual(self.client.get(BASE+"session").json()["learner"]["runs"], {})

    def test_progress_and_review(self):
        self.login()
        Learner.objects.update(step=4)
        book = Curriculum.objects.get().document
        l = book["lessons"][0]
        def event(action, **extra):
            return self.change("events", dict(type=action, lesson=l["id"], **extra)).json()["runs"][l["id"]]
        event("begin")
        event("next")
        event("hint")
        self.assertEqual(event("answer", value="private sentence")["feedback"],"retry")
        event("retry")
        for a in l["drills"]:
            event("answer", value=a["accept"][0])
            event("next")
        self.assertEqual(self.change("events", dict(type="next",lesson="G5")).status_code, 400)
        for _ in range(3):
            event("selfConfirm")
        for a in l["check"]:
            event("answer", value=a["accept"][0])
            state = event("next")
        self.assertEqual(state["check"], 8)
        self.assertEqual(state["independent"], len(l["drills"])+7)
        self.assertEqual(state["due"], state["origin"]+1)
        self.assertNotIn("private sentence", json.dumps(Progress.objects.get().state))
        self.assertEqual(self.change("events", dict(type="review",lesson="G5")).status_code,400)
        with patch("learners.views.local_day",return_value=state["origin"]+5):
            event("review")
            event("answer", value="lives")
            reviewed = event("next")
            self.assertEqual(reviewed["due"], state["origin"]+6)
            self.assertEqual(reviewed["retained"],1)
        self.assertEqual(LearningEvent.objects.filter(action="reviewComplete").count(),1)
        self.assertEqual(Progress.objects.count(),1)

    def test_timezone(self):
        with patch("django.utils.timezone.now",return_value=datetime(2026,3,8,19,tzinfo=timezone.utc)):
            self.assertEqual(local_day("Asia/Kolkata"),local_day("America/New_York")+1)

    def test_all_classes_and_intervals(self):
        book=Curriculum.objects.get().document
        self.assertEqual(book,json.loads((Path(__file__).resolve().parents[2]/"frontend/src/catalog-v3.json").read_text()))
        for l in book["lessons"]:
            state=INITIAL.copy()
            def act(action,day=100,**extra):
                nonlocal state
                state=transition(book,l,state,dict(type=action,**extra),day)
            act("begin")
            act("next")
            for a in l["drills"]:
                act("answer",value=a["accept"][0])
                act("next")
            for _ in range(3):
                act("selfConfirm")
            for a in l["check"]:
                act("answer",value=a["accept"][0])
                act("next")
            self.assertEqual(state["stage"],"Complete")
            if l["id"]=="VW":
                self.assertEqual(state["check"],0)
            for index,delta in enumerate(book["policy"]["days"]):
                day=100+delta
                self.assertEqual(state["due"],day)
                act("review",day)
                for a in (l["returns"] if l["id"]=="K1" else [l["returns"][index]]):
                    act("answer",day,value=a["accept"][0])
                    act("next",day)
            self.assertEqual(state["due"],0)

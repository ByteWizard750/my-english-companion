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
        book = Curriculum.objects.get(pk=3).document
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
        book=Curriculum.objects.get(pk=3).document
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

    def test_academy_permissions_and_locks(self):
        self.login()
        def send(action, **extra):
            return self.change("academy", {"type":action,"lesson":"1.1.1",**extra}, version=4)
        self.assertEqual(send("begin").status_code,400)
        Learner.objects.filter(user=self.user).update(step=4)
        for payload in [dict(type="begin",lesson="1.1.6"),dict(type="begin",lesson="3.1.1"),
                        dict(type="done", lesson="1.1.1"),dict(type="begin",lesson="1.1.1",score=6)]:
            self.assertEqual(self.change("academy",payload,version=4).status_code,400)
        self.assertFalse(Progress.objects.exists())
        self.assertEqual(send("bookmark",target="1.2.1",saved=True).status_code,400)
        mark=dict(type="bookmark",lesson="1.1.1",target="1.1.1",saved=True)
        rid=str(uuid4())
        for _ in range(2):
            snapshot=self.change("academy",mark,version=4,revision=0,requestId=rid).json()
            self.assertEqual(snapshot["academy"]["saved"],["1.1.1"])
        self.assertEqual(snapshot["revision"],1)
        self.assertEqual(self.change("academy",mark,version=4,revision=0).status_code,409)
        self.assertEqual(send("begin").status_code,200)
        self.assertEqual(send("practice").status_code,200)
        self.assertEqual(send("answer",value="is").status_code,200)
        self.assertEqual(send("answer",value="AM.").json()["academy"]["work"]["1.1.1"]["independent"],0)
        self.assertEqual(send("answer",value="am").status_code,400)
        other=get_user_model().objects.create_user("different",password=token_urlsafe())
        client=Client()
        client.force_login(other)
        blank=client.get(BASE+"session").json()["learner"]["academy"]
        self.assertEqual(blank["saved"],[])
        self.assertEqual(blank["work"],{})
        self.assertEqual(send("bookmark",target="1.1.1",saved=False).json()["academy"]["saved"],[])

    def test_v4_content_and_media(self):
        book=Curriculum.objects.get(pk=4).document
        root=Path(__file__).resolve().parents[2]/"frontend"
        source=json.loads((root/"src/v4.json").read_text())
        source["lessons"].update(json.loads((root/"src/home-v4.json").read_text()))
        self.assertEqual(book,source)
        ids=set()
        lessons=set()
        media={"welcome"}
        self.assertEqual(len(book["units"]),24)
        for unit in book["units"]:
            self.assertNotIn(unit["id"],ids)
            ids.add(unit["id"])
            if unit["prior"] not in ("—","Level 3"):
                self.assertTrue(set(unit["prior"].split(", ")).issubset(ids-{unit["id"]}))
            for i,item in enumerate(unit["sequence"],1):
                self.assertEqual(item["id"],f"{unit['id']}.{i}")
                self.assertNotIn(item["id"],lessons)
                lessons.add(item["id"])
                if unit["id"] in ("1.1","1.2","1.3","1.4"):
                    self.assertIn(item["id"],book["lessons"])
        self.assertEqual(len(lessons),157)
        for k,t in book["lessons"].items():
            self.assertIn(k,lessons)
            self.assertTrue(all(t[f] for f in ("say","rule","model","forms","te","task","error")))
            self.assertEqual(len(t["items"]),10)
            if not t["sounds"]:
                self.assertEqual(len({x["q"] for x in t["items"]}),10)
            for x in t["items"]:
                self.assertTrue(all(x["a"]))
                if "options" in x:
                    self.assertIn(x["a"][0],x["options"])
                    self.assertEqual(len(set(x["options"])),2)
            media.update([k,k+"-model"])
            media.update(k+"-"+str(i) for i in range(len(t["sounds"])))
            for i,w in enumerate(t.get("words",[])):
                self.assertEqual(len(set(w["examples"])),3)
                media.add(k+"-w"+str(i))
        self.assertEqual(media,{x.stem for x in (root/"public/voice").glob("*.mp3") if x.stat().st_size>1000})

    def test_academy_full_course_and_retention(self):
        from .academy import act
        self.login()
        row=Learner.objects.get(user=self.user)
        row.step=4
        book=Curriculum.objects.get(pk=4).document
        day=100
        for unit in book["units"][:4]:
            for entry in unit["sequence"]:
                key=entry["id"]
                def submit(action,**params):
                    with patch("learners.academy.local_day",return_value=day):
                        event=LearningEvent(learner=row,request_id=uuid4())
                        act(row,dict(lesson=key,type=action,**params),event)
                        event.save()
                        return event.progress.state
                submit("begin")
                submit("practice")
                for i,item in enumerate(book["lessons"][key]["items"][:8]):
                    if i==2:
                        submit("rehearsed")
                        submit("hint")
                    submit("answer",value=item["a"][0])
                    state=submit("next")
                self.assertEqual(state["score"],5)
                self.assertTrue(state["completed"])
                self.assertEqual(state["due"],101)
        self.assertEqual(Progress.objects.filter(curriculum_id=4,completed__isnull=False).count(),26)
        day=101
        submit("review")
        submit("hint")
        submit("answer",value=book["lessons"][key]["items"][8]["a"][0])
        state=submit("next")
        self.assertEqual((state["retained"],state["due"]),(0,102))
        for i in range(7):
            day=state["due"]
            state=submit("review")
            submit("answer",value=book["lessons"][key]["items"][state["index"]]["a"][0])
            state=submit("next")
        self.assertEqual((state["retained"],state["due"]),(7,0))

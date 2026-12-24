"""Explicit local-only browser test against an isolated PostgreSQL test database."""
import os
import secrets
import subprocess
from datetime import timedelta
from pathlib import Path
from unittest import skipUnless
from unittest.mock import patch

from django.contrib.sessions.models import Session
from django.core.management import call_command
from django.test import LiveServerTestCase, override_settings
from django.utils import timezone

from .models import Progress


@skipUnless(os.environ.get("MEC_BROWSER") == "1", "requires local Chrome and built frontend")
@override_settings(STATIC_URL="/static/", MEDIA_URL="/media/")
class Browser(LiveServerTestCase):
    # Restore the migration-seeded curriculum after each live test flush.
    serialized_rollback = True
    host = "127.0.0.1"

    def test_accounts(self):
        self.journey("accounts")

    def test_academy(self):
        self.journey("academy")

    def journey(self, script):
        password = secrets.token_urlsafe()
        with patch("learners.management.commands.createlearner.getpass", return_value=password):
            for name in ("learner-one", "learner-two"):
                call_command("createlearner", name)
        root = Path(__file__).resolve().parents[2] / "frontend"
        with subprocess.Popen(["node", "--experimental-strip-types", f"e2e/{script}.mjs", self.live_server_url],
                              cwd=root, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True) as app:
            app.stdin.write(password+"\n")
            app.stdin.flush()
            for line in app.stdout:
                command = line.strip()
                print(command, flush=True)
                if command == "DUE":
                    record = Progress.objects.get(lesson="G5", learner__user__username="learner-one")
                    record.state["due"] -= 1
                    record.state["origin"] -= 1
                    record.due -= timedelta(days=1)
                    record.save()
                elif command == "RECALL":
                    record = Progress.objects.get(lesson="1.1.1", learner__user__username="learner-one")
                    record.state["due"] -= 1
                    record.state["origin"] -= 1
                    record.due -= timedelta(days=1)
                    record.save()
                elif command == "EXPIRE":
                    Session.objects.update(expire_date=timezone.now()-timedelta(seconds=1))
                else:
                    continue
                app.stdin.write("ready\n")
                app.stdin.flush()
            self.assertEqual(app.wait(timeout=20), 0)

"""Opt in separately from offline CI. Uses the disposable test database only."""

import os
from unittest import skipUnless
from django.test import override_settings
from . import test_browser


@skipUnless(
    os.getenv("MAYA_LIVE_TEST") == "synthetic", "requires confirmed free quotas"
)
@override_settings(
    MAYA_TEST_USER="learner-one",
    MAYA_TUTOR="gemini",
    MAYA_SPEECH=True,
    MAYA_RECOGNIZER="sarvam",
)
class LiveMaya(test_browser.Browser):
    test_accounts = None
    test_academy = None

    def test_voice(self):
        self.journey("maya")

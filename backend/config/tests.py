from unittest.mock import patch

from django.db import OperationalError
from django.test import TestCase

URL = "/api/v1/healthz"


class HealthTests(TestCase):
    def test_ready(self):
        self.assertIn("no-store", self.client.get(URL)["Cache-Control"])
        self.assertEqual(self.client.get(URL).json(), {"status": "ready"})

    def test_database_failure(self):
        with patch("config.urls.connection.cursor", side_effect=OperationalError("private")):
            response = self.client.get(URL)
        self.assertEqual(response.status_code, 503)
        self.assertNotIn(b"private", response.content)

    def test_errors(self):
        for response, status in [(self.client.post(URL), 405), (self.client.get("/missing"), 404)]:
            self.assertEqual(response.status_code, status)
            self.assertEqual(response["Content-Type"], "application/problem+json")

    def test_unexpected_exception_is_redacted(self):
        self.client.raise_request_exception = False
        with patch("config.urls.connection.cursor", side_effect=RuntimeError("private")):
            response = self.client.get(URL)
        self.assertEqual(response.status_code, 500)
        self.assertEqual(response.json()["code"], "internal_server_error")
        self.assertNotIn(b"private", response.content)

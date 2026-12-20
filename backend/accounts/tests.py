from secrets import token_urlsafe

from django.contrib.auth import get_user_model
from django.test import TestCase

from .models import User


class IdentityTests(TestCase):
    def test_swapped_identity_and_password_hash(self):
        self.assertIs(get_user_model(), User)
        password = token_urlsafe()
        user = User.objects.create_user(username="example", password=password)
        user.refresh_from_db()
        self.assertNotEqual(user.password, password)
        self.assertTrue(user.check_password(password))
        self.assertFalse(user.is_staff or user.is_superuser)

    def test_missing_password_cannot_be_used(self):
        user = User.objects.create_user(username="pending")
        self.assertFalse(user.has_usable_password())

from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Authentication identity only. Learner data belongs in learners."""

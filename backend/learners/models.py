from django.conf import settings
from django.db import models


class Curriculum(models.Model):
    version = models.PositiveIntegerField(primary_key=True)
    document = models.JSONField()


class Learner(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    curriculum = models.ForeignKey(Curriculum, on_delete=models.PROTECT, default=3)
    name = models.CharField(max_length=48, blank=True)
    native = models.CharField(max_length=32, default="Telugu")
    teaching = models.CharField(max_length=32, default="English and Telugu")
    mode = models.CharField(max_length=24, default="Bilingual")
    speed = models.CharField(max_length=5, default="1")
    large = models.BooleanField(default=False)
    reduced = models.BooleanField(default=False)
    experience = models.CharField(max_length=20, default="Intermediate")
    confidence = models.CharField(max_length=20, default="Building")
    goals = models.JSONField(default=list)
    topics = models.JSONField(default=list)
    interests = models.CharField(max_length=100, blank=True)
    minutes = models.PositiveSmallIntegerField(default=15)
    zone = models.CharField(max_length=64, default="Asia/Kolkata")
    step = models.PositiveSmallIntegerField(default=0)
    placement = models.JSONField(default=dict)
    current = models.CharField(max_length=12, blank=True)
    revision = models.PositiveBigIntegerField(default=0)

    class Meta:
        constraints = [
            models.CheckConstraint(condition=models.Q(minutes__in=[5, 10, 15, 20, 30]), name="valid_minutes"),
            models.CheckConstraint(condition=models.Q(step__lte=4), name="valid_onboarding_stage"),
        ]


class Progress(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    curriculum = models.ForeignKey(Curriculum, on_delete=models.PROTECT)
    lesson = models.CharField(max_length=12)
    state = models.JSONField()
    started = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    completed = models.DateTimeField(null=True)
    due = models.DateField(null=True, db_index=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["learner", "curriculum", "lesson"], name="one_lesson_run")
        ]


class LearningEvent(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    request_id = models.UUIDField()
    progress = models.ForeignKey(Progress, on_delete=models.CASCADE, null=True)
    action = models.CharField(max_length=24)
    activity = models.CharField(max_length=90)
    verdict = models.CharField(max_length=24, blank=True)
    independent = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["learner", "request_id"], name="one_request_per_learner")
        ]


class LoginWindow(models.Model):
    source = models.CharField(max_length=64, primary_key=True)
    started = models.DateTimeField()
    failures = models.PositiveIntegerField(default=0)


class Bookmark(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    curriculum = models.ForeignKey(Curriculum, on_delete=models.PROTECT)
    target = models.CharField(max_length=32)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["learner", "curriculum", "target"], name="one_saved_note")
        ]


class MayaUsage(models.Model):
    provider = models.CharField(max_length=16, default="unknown")
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    reference = models.UUIDField()
    created = models.DateTimeField(auto_now_add=True, db_index=True)
    operation = models.CharField(max_length=16)
    model = models.CharField(max_length=80)
    input_units = models.PositiveIntegerField(default=0)
    output_units = models.PositiveIntegerField(default=0)
    milliseconds = models.PositiveIntegerField(default=0)
    status = models.PositiveSmallIntegerField(default=0)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["learner", "reference"], name="unique_maya_turn")
        ]

    def estimated_cost(self):
        """Return an indicative list price for successful measured units only."""
        if self.status != 200:
            return None
        if self.operation == "hear" and self.model == "saaras:v4":
            return ("INR", self.input_units * 0.49 / 60_000)
        if self.operation == "speak" and self.model == "bulbul:v3":
            return ("INR", self.input_units * 3 / 1000)
        if self.operation == "ask" and self.model == "gemini-3.1-flash-lite":
            return ("USD", (0.25 * self.input_units + 1.50 * self.output_units) / 1_000_000)
        return None

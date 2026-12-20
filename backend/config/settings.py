import os
from pathlib import Path

from dotenv import load_dotenv

if os.environ.get("DJANGO_SETTINGS_MODULE") == "config.settings":
    load_dotenv(Path(__file__).resolve().parents[2] / ".env")

SECRET_KEY = os.environ["SECRET_KEY"]
DEBUG = False
ALLOWED_HOSTS = ["localhost", "127.0.0.1"]
INSTALLED_APPS = ["django.contrib.contenttypes", "django.contrib.auth", "accounts", "rest_framework"]
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]
ROOT_URLCONF = "config.urls"
DATABASES = {"default": {
    "ENGINE": "django.db.backends.postgresql",
    "NAME": os.getenv("POSTGRES_DB", "companion"),
    "USER": os.getenv("POSTGRES_USER", "postgres"),
    "PASSWORD": os.environ["POSTGRES_PASSWORD"],
    "HOST": os.getenv("POSTGRES_HOST", "127.0.0.1"),
    "PORT": os.getenv("POSTGRES_PORT", "55437"),
    "OPTIONS": {"connect_timeout": 3},
}}
REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": ["rest_framework.renderers.JSONRenderer"],
    "DEFAULT_AUTHENTICATION_CLASSES": [],
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticated"],
    "UNAUTHENTICATED_USER": None,
    "EXCEPTION_HANDLER": "config.errors.handle",
}
LOGGING = {
    "version": 1,
    "disable_existing_loggers": True,
    "formatters": {"safe": {"()": "config.errors.SafeFormatter"}},
    "handlers": {"console": {"class": "logging.StreamHandler", "formatter": "safe"}},
    "loggers": {name: {"handlers": ["console"], "propagate": False, "level": "INFO"}
                for name in ("django", "django.server")},
    "root": {"handlers": ["console"], "level": "INFO"},
}

AUTH_USER_MODEL = "accounts.User"
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": f"django.contrib.auth.password_validation.{validator}"}
    for validator in (
        "UserAttributeSimilarityValidator", "MinimumLengthValidator",
        "CommonPasswordValidator", "NumericPasswordValidator",
    )
]
DEFAULT_AUTO_FIELD = "django.db.models.AutoField"

INSTALLED_APPS += ["django.contrib.sessions", "learners"]
MIDDLEWARE.insert(1, "django.contrib.sessions.middleware.SessionMiddleware")
MIDDLEWARE.insert(2, "django.contrib.auth.middleware.AuthenticationMiddleware")
MIDDLEWARE.insert(0, "learners.security.PrivateResponses")
REST_FRAMEWORK["DEFAULT_AUTHENTICATION_CLASSES"] = ["rest_framework.authentication.SessionAuthentication"]
REST_FRAMEWORK["DEFAULT_PARSER_CLASSES"] = ["rest_framework.parsers.JSONParser"]
SESSION_COOKIE_AGE = 7 * 86400
SESSION_COOKIE_HTTPONLY = CSRF_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = CSRF_COOKIE_SAMESITE = "Lax"
CSRF_FAILURE_VIEW = "learners.security.csrf_failure"
AUTH_PASSWORD_VALIDATORS[1]["OPTIONS"] = {"min_length": 12}
USE_TZ = True
TIME_ZONE = "UTC"

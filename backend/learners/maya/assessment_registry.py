"""Explicit provider selector for pronunciation assessment.

Returns None when no provider is configured. Never silently falls back between
vendors and never substitutes speech recognition confidence for scoring.
"""

from django.conf import settings
from .azure import AzureSpeech
from .local_gop import LocalGOP
from .speechace import Speechace


def get_assessment_adapter():
    provider = getattr(settings, "MAYA_ASSESSMENT_PROVIDER", "").strip().lower()
    if provider == "local_gop":
        locale = getattr(settings, "MAYA_ASSESSMENT_LOCALE", "en-IN")
        return LocalGOP(locale=locale)
    if provider == "speechace":
        locale = getattr(settings, "MAYA_ASSESSMENT_LOCALE", "en-us")
        return Speechace(locale=locale)
    if provider == "azure":
        locale = getattr(settings, "MAYA_ASSESSMENT_LOCALE", "en-IN")
        return AzureSpeech(locale=locale)
    return None

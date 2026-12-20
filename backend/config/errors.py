import json
import logging
from http import HTTPStatus

from django.http import JsonResponse


class SafeFormatter(logging.Formatter):
    def format(self, record):
        return json.dumps({"level": record.levelname, "logger": record.name,
                           "status": getattr(record, "status_code", None)})


def problem(status):
    return JsonResponse({"status": status, "code": HTTPStatus(status).name.lower(),
                         "title": HTTPStatus(status).phrase},
                        status=status, content_type="application/problem+json")


def handle(exc, context):
    from rest_framework.views import exception_handler
    result = exception_handler(exc, context)
    if result is None:
        return None
    response = problem(result.status_code)
    for header in ("Retry-After", "WWW-Authenticate"):
        if header in result:
            response[header] = result[header]
    return response

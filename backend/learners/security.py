from django.utils.cache import add_never_cache_headers
from config.errors import problem


def csrf_failure(request, reason=""):
    return problem(403)


class PrivateResponses:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if request.path.startswith("/api/"):
            add_never_cache_headers(response)
        return response

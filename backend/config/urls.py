from django.db import DatabaseError, connection
from django.urls import path
from django.views.decorators.cache import never_cache
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .errors import problem


@never_cache
@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            if cursor.fetchone() == (1,):
                return Response({"status": "ready"})
    except DatabaseError:
        pass
    return problem(503)


urlpatterns = [path("api/v1/healthz", health)]
handler400 = lambda request, exception: problem(400)
handler403 = lambda request, exception: problem(403)
handler404 = lambda request, exception: problem(404)
handler500 = lambda request: problem(500)

from learners import views

urlpatterns += [
    path("api/v1/session", views.session),
    path("api/v1/login", views.signin),
    path("api/v1/logout", views.signout),
    path("api/v1/curriculum", views.curriculum),
    *[path("api/v1/" + area, views.mutate, {"area": area})
      for area in ("profile", "onboarding", "placement", "start", "events", "academy", "sounds")],
]

from learners.maya.api import turn
urlpatterns.append(path("api/v1/maya", turn))

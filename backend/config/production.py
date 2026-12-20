from .settings import *

ALLOWED_HOSTS = [os.environ["APP_HOST"]]
if "*" in ALLOWED_HOSTS[0] or len(SECRET_KEY) < 50:
    raise ValueError("Invalid production configuration")
SECURE_SSL_REDIRECT = SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
DATABASES["default"]["USER"] = os.environ["POSTGRES_USER"]
DATABASES["default"]["OPTIONS"]["sslmode"] = "verify-full"

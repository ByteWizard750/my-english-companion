import os
import secrets

with open(".env", "x", opener=lambda path, flags: os.open(path, flags, 0o600)) as config:
    for name in ("SECRET_KEY", "POSTGRES_PASSWORD"):
        print(f"{name}={secrets.token_hex(36)}", file=config)

# My English Companion
Learn. Practise. Speak with Confidence.

Phase 1 is a local preview with eight playable v3 classes, scripted tutor turns and simulated microphone states. Display preferences, class position, demonstration counters and review dates persist locally. No account, recorded audio or live AI. Start Docker Desktop with Compose, Python 3.13 and Node 22.13+ on the 22 line with npm. No host PostgreSQL or provider accounts required.

From the repository root on macOS or Linux, run setup once:
```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.txt
python3 scripts/setup.py
(cd frontend && npm ci)
```
Setup creates a private root .env matching .env.example and refuses overwrite. Skip it if already configured. Never expose secrets in VITE_ variables.

Start each session from root:
```sh
docker compose up -d --wait
.venv/bin/python backend/manage.py migrate
.venv/bin/python backend/manage.py runserver 127.0.0.1:8000
```
Second terminal from root:
```sh
cd frontend
npm run dev
```
Open the printed localhost URL for Home. Select the app name for Welcome and Check connection. Visit Profile for text size, motion and language assistance. Choose Continue learning → Begin class → Start practice. Journey → Level 2 opens Simple past, Asking questions and Subject–verb agreement without placement. Profile → Reset preview progress clears the demonstration. English playback needs a local system voice. Vite proxies /api to Django. Optional frontend/.env.local VITE_API_BASE defaults to /api/v1. GET http://127.0.0.1:8000/api/v1/healthz checks SELECT 1 and returns ready or HTTP 503. For install testing run npm run build then npx vite preview on localhost. Stop processes with Ctrl-C and run docker compose stop from root.

Checks from root:
```sh
source .venv/bin/activate
(cd backend && python manage.py check && python manage.py makemigrations --check --dry-run && python manage.py test)
(cd frontend && npm run lint && npm test && npm run build)
```
For approved schema changes run manage.py makemigrations from backend, review SQL and migrations, then migrate. Use accounts.User for identity. No login endpoints exist. Tests require permission to create a disposable database.

If Docker is unavailable start Desktop and check docker compose ps. If 55437 is occupied change the host mapping and set POSTGRES_PORT in root .env. Existing volumes retain initial passwords, so restore matching credentials instead of deleting data. If connection fails check Django first and restart Vite after env changes. Use npm ci with the included lockfile. Format with npx prettier --write src from frontend.

Production is unprovisioned. config.asgi defaults to config.production requiring injected SECRET_KEY, APP_HOST and POSTGRES_USER plus POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT and POSTGRES_DB. Use a restricted role, trusted database CA and HTTPS. Never expose development servers.

After a production build, run `npm run review` from frontend with Google Chrome installed. The script runs a temporary local preview on port 4181, exercises Playwright journeys and axe scans, and refreshes docs/academy. See [Phase 1 review](docs/PHASE_1_REPORT.md).

See [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md) and [validation](docs/VALIDATION_PLAN.md).

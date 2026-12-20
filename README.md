# My English Companion
Learn. Practise. Speak with Confidence.

Phase 2 adds private learner accounts and server-backed progress to eight scripted classes. Preview is separate and never imported. Speaking is self-confirmed. No live AI or microphone recording. See the [integration report](docs/PHASE_2_REPORT.md).

Use Docker Desktop with Compose, Python 3.13 and Node 22.24.0 with npm. With nvm, run `nvm install 22.24.0 && nvm use 22.24.0` in each shell. Compose provides PostgreSQL on localhost port 55437. Keep the frontend curriculum JSON available during backend migration.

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
# Once per new account, choose a private password at the two hidden prompts
.venv/bin/python backend/manage.py createlearner learner
# On subsequent starts skip createlearner
.venv/bin/python backend/manage.py runserver 127.0.0.1:8000
```
Second terminal from root:
```sh
cd frontend
npm run dev
```
Open the printed localhost URL (normally http://localhost:5173/). Use the username you created, finish onboarding and choose a class. Profile includes sign-out. For private recovery the operator verifies identity and runs `.venv/bin/python backend/manage.py changepassword learner`. Never share passwords in chat or command arguments. Use the separate preview for an anonymous demonstration. Keep Vite and Django on loopback. Vite proxies /api with the original Host for same-origin sessions. GET http://127.0.0.1:8000/api/v1/healthz checks SELECT 1 and returns ready or HTTP 503. For install testing run npm run build then npx vite preview on localhost. Stop processes with Ctrl-C and run docker compose stop from root.

Checks from root:
```sh
source .venv/bin/activate
(cd backend && python manage.py check && python manage.py makemigrations --check --dry-run && python manage.py test)
(cd frontend && npm run lint && npm test && npm run build && npm audit)
python -m unittest discover -s benchmarks
# With Google Chrome, current build and PostgreSQL test database privileges
(cd frontend && MEC_CAPTURES=$(mktemp -d) npm run review)
(cd backend && MEC_BROWSER=1 python manage.py test)
```
For approved schema changes run manage.py makemigrations from backend, review SQL and migrations, then migrate. Use accounts.User for identity. Tests require permission to create a disposable database.

If Docker is unavailable start Desktop and check docker compose ps. If 55437 is occupied change the host mapping and set POSTGRES_PORT in root .env. Existing volumes retain initial passwords, so restore matching credentials instead of deleting data. If connection fails check Django first and restart Vite after env changes. Use npm ci with the included lockfile. Format with npx prettier --write src from frontend.

Production is unprovisioned. config.asgi defaults to config.production requiring injected SECRET_KEY, APP_HOST and POSTGRES_USER plus POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT and POSTGRES_DB. Use a restricted role, trusted database CA and HTTPS. Never expose development servers.

The browser tests use ports 4181 and 4191. The account suite refreshes docs/phase2 and the local journey WebM. Without MEC_CAPTURES, preview review writes to docs/academy. See [Phase 1 review](docs/PHASE_1_REPORT.md).

See [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md) and [validation](docs/VALIDATION_PLAN.md).

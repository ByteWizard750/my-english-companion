# Phase 0 finalisation — independently approved

## Scope and decisions
Preserved Revision 2 byte-for-byte (cmp). AGENTS and DECISIONS now prioritise measured quality within approved budgets, retain optional learning-based XP and establish phase review before Git publication. ROADMAP and VALIDATION_PLAN cover Phase 0.5 candidates and mobile decision gates. No trials, SDKs, gamification, onboarding or deployment. No Phase 0.5 or Phase 1 implementation.

## Database and backend
Preflight showmigrations and PostgreSQL table inspection found only contenttypes 0001/0002 and django_migrations plus django_content_type. No existing auth tables. Applied Django auth migrations and accounts.0001_initial to the existing database without reset. AUTH_USER_MODEL is accounts.User, a minimal AbstractUser subclass. Django hashers and validators retained. Future password forms must invoke validation. No learner fields or login endpoints.
Python 3.13.3 clean venv, pip install -r backend/requirements.txt, pip check and pip freeze comparison passed. Django 5.2.20, DRF 3.18.3 and psycopg 3.3.10. PostgreSQL 17 via Compose on loopback 55437. manage.py check, migrate --check, makemigrations --check --dry-run and six tests passed, covering identity, password handling, readiness, 503, 404/405 and redacted 500. pip-audit 2.10.1 --no-deps --disable-pip against all seven pinned distributions reported no known vulnerabilities.

## Frontend and integration
System Node 22.12 failed strict install for eslint-visitor-keys 5.0.1. Use Node 22.24.0 (.nvmrc and CI), npm 10.9.0. npm ci --engine-strict, npm ls, lint, two tests and build (tsc, Vite and check-pwa.mjs) passed. React 19.3.1, TS 5.9.3, Vite 7.3.8, Tailwind 4.3.5. Desktop headless Chrome rendered Check connection. curl via preview returned HTTP 200 ready with no-store. Manifest standalone, root scope, 192 and 512 PNGs verified. Removed duplicate icon references. Eight static precache entries, root-only navigation fallback and no runtime data caching. Keep user data out of frontend assets. Generated worker checks do not simulate offline lifecycle or physical Android.

## Dependency review
Original development chain for every row: vite-plugin-pwa 2.0.0 → workbox-build 7.4.1 → glob 11.1.0 → minimatch 10.2.6. The last hop applies only to minimatch. Audit also attributed inherited risk to both parents. No production runtime path identified for any row. Development and CI exposure depends on build inputs.

| Advisory | Affected npm range for installed branch | Patched examples | Build exposure and mitigation |
|---|---|---|---|
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) | glob >=9 <13.0.7 | 13.0.7, 14.0.2 | Aborted traversal can continue consuming resources. No cancellation-dependent control here. Bound build workspace and time. |
| [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) | glob <=14.0.5 | 14.0.6 | Braces in root can bypass absolute ignore patterns. Use explicit public file allowlists and inspect output. |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | minimatch >=7 <11.0.1 | 11.0.1 | Crafted patterns amplify resource use during optimisation. Keep build patterns fixed. |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | minimatch >=7.4 <=11.0.7 | 11.0.8 | Escaped literals can match unintended paths. Avoid constructing patterns from external input. |

Resolution for all four: scope glob 14.0.9 to workbox-build, resolving minimatch 11.0.19 together. Both npm audit and npm audit --omit=dev returned zero. The scoped override crosses a major version. Retest and remove when upstream supports patched versions. Keep generated cache assertions in CI. npm also warned about deprecated ESLint 9 and whatwg-encoding. Review tooling upgrades separately.

## Security and release gates
DEBUG off, host restrictions, HTTPS redirect, secure cookies, database TLS verification in production, same-origin proxy, no permissive CORS. CSRF middleware enabled. DRF authentication disabled until Phase 2. Require session CSRF and ownership tests before mutations. Structured logs omit payloads. Production check --deploy with test environment reported W005 and W021. Do not extend HSTS to all subdomains or preload until domain ownership and HTTPS readiness are confirmed. No production connectivity tested. Audits cannot establish complete security.
Local generated secrets, recordings and dumps excluded.

## Approval and scope of v0.1.0
Independent review approved the initial commit and GitHub publication. This checkpoint covers the PWA welcome shell, PostgreSQL readiness API, custom identity model, automated checks and development setup. It is a technical foundation only.

- Remaining validation includes physical Android recording, permissions, installation, offline recovery, accessibility, latency and lifecycle behaviour. Review HSTS settings against the eventual deployment domain.
- Future features include login, onboarding, tutor conversations, pronunciation drills, Telugu assistance, adaptive revision, learner memory and mature gamification.
- Provider selections remain open for Phase 0.5 benchmarking. No model, speech, assessment, translation or real-time voice vendor has been chosen.
- Accepted maintenance risks include the scoped Workbox dependency override and deprecated development tooling. Recheck generated assets on dependency changes.

Use main for independently reviewed phase checkpoints. Start future feature branches from develop.

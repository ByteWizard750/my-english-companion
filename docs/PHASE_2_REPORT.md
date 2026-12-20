# My English Companion · Phase 2 independent review

**Phase 2 feature branch.** The latest main checkpoint is Phase 1. Signed-in learning requires the local API and database. Maya remains scripted. No deployment, paid calls, commercial integration or Phase 3 work.

## Publication record

Reviewed the existing architecture, education blueprint, Director, curriculum, activity, revision, avatar, provider studies and test coverage. Both original blueprints remain unchanged. Phase 1 preserved the four-level map, eight playable classes and explicit demonstration labels. Its gate passed 19 frontend, six Django and six benchmark tests, type checking, lint, build, PWA checks, eight browser journeys and 23 axe scans. Dependency audits and staged-file review found no known dependency vulnerabilities or exposed credentials. Included referenced synthetic images and excluded recordings and surplus captures.

Published 67 files in [a12113a7c9c2ccac8f47fc6c2489eb0d10b518e5](https://github.com/ByteWizard750/my-english-companion/commit/a12113a7c9c2ccac8f47fc6c2489eb0d10b518e5), `feat: complete Phase 1 teacher-led English academy foundation`. Fast-forward integration and non-force push succeeded. The annotated v0.3.0 tag targets that commit. GitHub reported completed and successful runs for [main](https://github.com/ByteWizard750/my-english-companion/actions/runs/50638757131), [develop](https://github.com/ByteWizard750/my-english-companion/actions/runs/50638757116), [feature/premium-ui-ux](https://github.com/ByteWizard750/my-english-companion/actions/runs/50638757212) and [v0.3.0](https://github.com/ByteWizard750/my-english-companion/actions/runs/50638757885).

## Private academy and data flow

React restores the learner from Django on startup. The account gate keeps sign-in, onboarding, placement, authenticated routes and explicit preview separate. The browser holds the authenticated snapshot in memory. Focus, session checks and cross-tab notifications help reset expired or switched identities. Preview preferences and progress stay local and are never imported. Logout flushes the server session and removes the learner view. Network failures require reconnection for authenticated work.

Django's existing custom User authenticates private accounts. An operator creates non-staff users with hidden password prompts, standard Django hashing and validators including a 12-character minimum. Sign-in supports password managers. There is no public registration or recovery link. Verify the person's identity privately before using Django changepassword. Eight unsuccessful attempts per direct peer within ten minutes trigger throttling. Successful login clears the window. Expired windows are pruned on login. Shared proxies can group users together.

Database sessions expire after seven days. Session and CSRF cookies are HttpOnly and SameSite Lax. The masked CSRF value comes from the session response. Login explicitly checks CSRF, and authenticated writes use DRF session checks. API responses carry no-store headers. Workbox caches static resources and limits navigation fallback to app routes. Do not put learner data or credentials in VITE variables, browser storage, URLs or request logs.

Use HTTP only on development loopback with the same-origin proxy. Production requires config.production, HTTPS, secure cookies, redirect and HSTS, restricted hosts, protected environment secrets, trusted database TLS and a least-privilege database role. Verify proxy headers and edge throttling before exposure. Run clearsessions periodically. Production security and deployment review remain open.

## Persistence and learning evidence

The local PostgreSQL database has Django sessions and learners migrations 0001_initial and 0002_catalog. Fresh test databases exercised both. The v3 source is [catalog-v3.json](../frontend/src/catalog-v3.json). Migration 0002 reads this repository file into Curriculum.document. Ship it with migrations. Preserve each published file and snapshot, add a new numbered file and migration for new content, and explicitly map learner progress before changing versions. Version isolation relies on that release discipline. Verify client and database versions together before upgrades.

| Record | Responsibility |
|---|---|
| Curriculum | Versioned document for the level, unit and topic map, lesson IDs, activities, assessments and policy |
| Learner | One profile per identity, assigned curriculum, onboarding step, placement outcomes, current class and write revision |
| Progress | Unique learner, version and lesson state, completion time and next review date |
| LearningEvent | Per-learner request key, activity coordinate, verdict, assistance actions, independence and completion history |
| LoginWindow | Temporary peer address and throttling counters |

The browser renders the snapshot. The Python Director owns authenticated transitions. The TypeScript Director supports preview. Keep parity tests when changing either. Each mutation locks the learner and commits state, evidence and revision together. Duplicate request IDs return current state. Stale revisions conflict. The server derives the item, validates answer forms and rejects arbitrary completion or score fields. It records outcomes without retaining typed exercise text. The authored practice keys are inspectable, so this is unsuitable for high-stakes testing.

### Learner experience

1. Maya introduces three resumable steps covering preferred name, native language and timezone, experience, confidence and goals, then daily minutes, topics, interests, teaching language and Telugu support. Profile uses one language assistance control. Saving a pending profile edit preserves the latest assistance selection. Profile also saves playback speed, larger text and reduced motion. No microphone prompt is needed.
2. Nine written probes cover order, routines, articles, time, past tense, questions, agreement, vocabulary and reading. A tenth uses optional local listening. The server checks the next ID and normalized answer against explicit alternatives. Empty responses remain unscored. Self-reported speaking confidence is separate. No CEFR or speaking score is inferred.
3. Incorrect responses suggest classes in question order and identify prerequisites. Correct responses show strengths. Beginners default to G5. Other defaults favour cooking, conversation or past events. Learners may choose any available class without completing planned material. Placement never grants completion.
4. Home shows the learner, current objective, continue action, daily time, due work, upcoming topics and recent activity. An unfinished selection takes priority. The full Journey distinguishes available and planned topics. Conversation and pronunciation remain previews.
5. Understand, construct, rehearse guided and free speech, finish the assessment and return for spaced recall. Hints, Telugu support, retries and remediation affect evidence. Both speech stages require self-confirmation. Assisted, repeated, repair and audio-dependent responses do not earn independent credit. Completion is separate from demonstrated understanding.
6. Progress shows class completion, assessment results, practice needs and review evidence. Recent history shows up to eight completions. Provisional thresholds are seven independent assessment answers for grammar, six for VW and eight for K1. Grammar requires three successful independent reviews for provisional mastery. These rules need educator validation.

Review offsets are 1, 2, 4, 7, 14 and 30 calendar days from initial completion in the learner's IANA timezone. An overdue item stays due until reviewed. The next date is the later of tomorrow and the next original target. Only one date is active per class. After six reviews it clears. Completing a review and demonstrating independent recall are tracked separately. K1 requires eight independent wins for recall credit. Schedule and common thresholds live in the version policy. Class-specific exceptions remain in code.

## API contract

Under `/api/v1/`, use same-origin cookies, JSON and X-CSRFToken on POST. Refresh the token after login. Only health, session discovery and login allow anonymous access. Account ownership comes from request.user.

| Route | Request and response |
|---|---|
| GET healthz | Database readiness or 503 |
| GET session | csrf and learner, null when signed out |
| POST login / logout | Username and password as lowercase keys for login, empty object for logout. Returns session envelope |
| GET curriculum | Assigned version's curriculum document |
| POST onboarding | Each exact field group in order, `name native zone`, `experience confidence goals`, `minutes topics interests mode teaching` |
| POST placement | Current id and answer strings |
| POST start | Selected playable lesson after assessment |
| POST profile | Validated subset of profile fields, including speed, large and reduced, after setup |
| POST events | lesson and type, plus value only for answer |

The last five rows take a wrapper like this, using a fresh UUID per intent and current server revision.

```json
{"requestId":"52133e53-b451-4ff5-9367-e77cb694cbef","revision":14,"version":3,"data":{"lesson":"G5","type":"begin"}}
```

Available actions depend on stage and include begin, next, answer, hint, explain, telugu, retry, model, practice, optional, selfConfirm, pause, repeat and review. Successful writes return the learner snapshot with account, profile, step, revision, version, current, day, runs, placement, question, plan and history. Runs contain activity position, attempts, assessment and schedule. Plan includes strengths, gaps, prerequisites, recommended, next, upcoming, due and minutes. Errors use status, code and title. Handle 400 invalid input, 401 incorrect credentials, 403 session or CSRF failure, 409 refresh required and 429 throttling. Retry an uncertain write with its original key.

## Privacy and recovery

Use sign-out on shared devices. Preview reset affects only demonstration data. No learner audio or profile is sent to AI services. For future export or deletion, verify identity out of band, scope the request to the learner, include profile, placement, progress and event history in a private export, and exclude credentials and sessions. Deletion requires session revocation, removal of related records, verification and an agreed backup expiry policy. These are operator requirements. There is no self-service export or deletion control. Define retention, backup recovery and support processes before broader use.

## Verification and evidence

| Local check | Result |
|---|---|
| Django including live Chrome and disposable PostgreSQL | 16 passed, including authentication, validation, CSRF, throttling, isolation, transitions, duplicate requests, scheduling and timezone checks |
| Frontend and benchmark suites | 25 and 6 passed |
| Build | TypeScript, lint, Prettier, Vite and PWA checks passed. Ten precache entries, 461.29 KiB |
| Database | System check, migration consistency, applied migrations and pip check passed |
| Dependencies | npm audit and pip-audit reported no known vulnerabilities. Python scan checked pinned requirements with --no-deps and warned about missing full hashes |
| Browser | Eight preview classes and 23 axe scans. Signed-in suite added 15 axe scans with no reported violations. Keyboard and responsive checks included |
| Repository | Whitespace check passed. Targeted secret-pattern scan found no matches. These checks cannot rule out all defects |

The live test created two synthetic accounts through createlearner using a temporary random password. The first learner completed onboarding and placement, began G5 and resumed after reload. A second independent Chrome context signed in and reached the same unfinished exercise. The other learner started with separate progress. Logout and return restored the first learner's class. The learner completed the assessment, then reviewed after the test harness moved the due date in the disposable database. Expiring the database session returned the browser to sign-in. Browser cache checks passed. No production clock changes or test-only API routes were needed.

[All 23 browser captures](phase2/). Running the live browser suite generates a silent recording locally at `docs/phase2-journey.webm`. Recordings are excluded from Git.

| Onboarding | Recommendation | Personalised Home |
|---|---|---|
| ![Welcome](phase2/welcome.png) | ![Recommendation](phase2/recommended.png) | ![Home](phase2/home.png) |
| ![Resumed exercise](phase2/resume.png) | ![Progress](phase2/progress.png) | ![Review evidence](phase2/reviewed.png) |

Additional evidence includes [sign-in](phase2/signin.png), [placement](phase2/placement.png), [second account](phase2/second.png), [due review](phase2/due.png), [recall](phase2/recall.png), [360px Home](phase2/home-360.png) and [desktop Profile](phase2/profile-1366.png). Full-page captures can show sticky navigation partway down the page. The recording shows the actual viewport.

## Local launch and change inventory

Follow the [README](../README.md) for initial environment setup and test commands. With the configured environment and Docker running, use Node 22.24.0 and Python 3.13 from the repository root.

```sh
docker compose up -d --wait
.venv/bin/python backend/manage.py migrate
# Once, with your own private password
.venv/bin/python backend/manage.py createlearner learner
.venv/bin/python backend/manage.py runserver 127.0.0.1:8000
```

In another terminal run `cd frontend && npm run dev`. Open [localhost](http://localhost:5173/). The live page, session and health routes returned HTTP 200. Browser test identities disappear with the test database. No permanent account was provisioned.

The `feature/phase-2-personalised-learning` branch starts at the published develop checkpoint. This feature branch leaves main, develop and release tags unchanged. See GitHub Actions for checks on each push.

- Backend config settings and URLs, new learners package with models, migrations, security middleware, views, Director, placement, management command and tests.
- Frontend main, App, account and tests, Lesson, Pages, preview, course, director, catalog-v3, academy CSS and Vite proxy. Browser scripts include accounts, interaction, perf and review.
- README, decisions, this report, phase2 captures and local ignored WebM. Older untracked academy captures, screenshots and Scene.tsx were left untouched.

## Remaining validation and Phase 3 boundary

Independent review remains necessary for Telugu quality, placement coverage, alternative answers, threshold calibration, visual polish, avatar quality, physical Android installation, local voices, assistive technology, device switching and full browser restart. Separate browser contexts tested server restoration. No physical device or long-term retention study was run. Continue monitoring the scoped Workbox override.

A future provider adapter can receive the curriculum version, lesson, activity, stage, permitted teaching preferences and relevant evidence. Return proposed explanations, grammar feedback, conversation or speech cues through a separate presentation layer. Keep recognition, Telugu synthesis, avatar timing and pronunciation evaluation replaceable and consent-gated. Only the authenticated Director may change learning evidence. Provider selection, speech analysis and live AI remain open.

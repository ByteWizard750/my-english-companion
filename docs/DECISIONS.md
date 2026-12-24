# Decision record

## Approved
Revision 2 governs product intent subject to the Phase 0 request. Use the approved modular stack. Compose runs PostgreSQL only in development so the two hot-reload processes use local tooling. Pin Python distributions and npm dependencies with lockfile. Use Django 5.2 LTS for Python 3.13 and Vite 7 for Node 22.13+ on the 22 line. Track PostgreSQL 17 patch updates via the alpine tag. No motion library until a motion requirement exists.

## Provisional
§22 D4/D8/D12/D13 read as commitments. The request reopens recognition, assessment, model, worker and hosting. All providers, locales, phoneme coverage, terms and costs await validation. §7 mentions scores on transcription while §8 excludes default conversation scoring. Keep separate contracts. §15 state stores deferred until justified. §17 live spikes require separate consent and budget.

## Approved amendments following independent review
Select by measured learning outcomes, pronunciation accuracy, natural voice, Telugu quality, premium mobile UX, latency, reliability, privacy, security, maintainability and extensibility. Ignore familiarity, prior experience and popularity. Within an explicit approved budget prioritise quality over cost. Require measurable benefit and approval before replacing the stack or adding infrastructure.

Keep GitHub Actions and the mobile-first PWA. Consider Radix UI or shadcn/ui for accessible controls, TanStack Query for server state, Framer Motion for purposeful animation, Playwright for browser journeys, pytest/pytest-django for expanded tests and Caddy for HTTPS only when needed. If physical Android results show material limitations, compare Capacitor, React Native, Flutter and native Android on the same tasks. Prefer reuse when quality is comparable. No migration approved.

accounts.User extends AbstractUser from 0001_initial. Retain Django hashing and password validation. Use settings.AUTH_USER_MODEL for relations and get_user_model() at runtime. Keep learner fields separate. Login identifier and recovery remain open. Future sessions need CSRF, revocation, login throttling, owner checks for all queries, writes and jobs, isolation tests and export/deletion.

Retain XP, achievements, badges, daily missions, gentle streaks, milestones and personal recognition for Phase 7. Reward verified learning, allow opting out where appropriate, avoid pressure, missed-day penalties, childish visuals and default rankings. Start revision with mastery and simple schedules before evaluating FSRS. ROADMAP supersedes §17 sequencing and earlier release assumptions. Provisional selection precedes design. Live evaluation gates affected production features. All provider candidates remain unselected.

## Rejected for this scope
Microservices, Redis/Celery, vector storage, orchestration frameworks, Kubernetes, custom training and additional client stores add unproven operating cost. No simulated progress or AI scoring.

## Open risks
Confirm target handset, low-connectivity behaviour, native reviewers, false correction tolerance, spending cap, retention and backup deletion windows. Browser retry persistence conflicts with zero retention until explicit expiry and user controls exist.

## Phase 0.5A research findings · 20 December 2026 · provisional
See the [research report](research/PHASE_0_5A_REPORT.md) for dated evidence. No provider, contract, budget or architecture change is approved. Compare a single tutor and turn-based PWA first. Test mixed-language transcription separately from literal preservation. Azure lists en-IN assessment but US-only phoneme labels and prosody prevent parity assumptions. Hold Speechace pending retention and evaluation rights review. Human intelligibility and privacy are gates before enabling assessment. Keep numeric feedback unavailable if calibration fails. The [shortlist](research/BENCHMARK_SHORTLIST.md) proposes future comparisons only.

## Consolidated Phase 0.5
ROADMAP phases 0–9 supersede earlier numbering. Combine the Telugu bridge, interactive lessons and scenarios in Phase 5. One prompt and independent review per major phase. Follow the [provisional stack](research/PHASE_0_5_REPORT.md) and VALIDATION_PLAN. Keep turn-based PWA and editable PostgreSQL memory. Local transport tests cannot clear a vendor or learner-facing scores. No split tutor or separate translator without educational evidence.

## Phase 1 redesign · pending visual approval

Use versioned local content, objective checks and explicit rehearsal confirmations to demonstrate progression before learner accounts. Keep completion separate from assessment evidence. The four-level v3 education map supersedes the earlier six-level preview. All eight current classes can be entered independently. The original v2 document still governs technical architecture. The latest brief replaces fixed drill counts with short evidence-based practice. See [v3](EDUCATION_V3.md) for the educational proposal. A reusable SVG character accepts discrete expression states with CSS motion and an accessible reduced-motion mode. Do not connect a live voice provider, record audio, grant proficiency or create database tables in this preview. See [the review report](PHASE_1_REPORT.md) for measurements, dependencies and risks.

## Phase 2 private academy

Use operator-created accounts, Django database sessions and same-origin CSRF protection. Keep preview data separate. PostgreSQL owns authenticated progress and revision dates. A versioned JSON curriculum snapshot and server-side Director validate each event under a learner lock. Preserve old catalogues for historical migrations. The TypeScript Director continues to support the offline demonstration. See [contracts, limits and evidence](PHASE_2_REPORT.md).

## Local academy review

Keep the v3 path intact. Add curriculum 4 and scoped bookmarks alongside existing records. Only authored lessons enter the player. The supplied blueprint ends at §8, so the four playable unit drafts and scheduling rules remain provisional. Keep perceived sound choices separate from self-confirmed speech. Use local audio and a browser-rendered portrait pending review of educational quality, voice rights and device behaviour. See the [academy report](ACADEMY_TRANSFORMATION_REPORT.md).

## Phase 3 development boundary

Use turn-based transcription with explicit transcript confirmation and short structured explanations. The director remains authoritative. No implicit provider fallback, real learner traffic, live scoring, or saved conversational memory. Limit external calls to one explicitly designated development account using synthetic material. The account allowlist is an operational guard. It cannot classify all personal information. Revalidate privacy terms, access, rate caps, billing and teaching quality before widening access. See [Phase 3 evidence](PHASE_3_REPORT.md).

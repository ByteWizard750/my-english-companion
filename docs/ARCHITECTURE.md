# My English Companion — Architecture & Implementation Blueprint (v2)

*Tagline: Learn. Practise. Speak with Confidence. · Revision 2, 20 Dec 2026 · intended as the source of truth for implementation with OpenAI Codex. No application code is included.*

**Evidence legend used throughout:** ✅ confirmed in vendor/academic documentation read while preparing this document · 🟡 plausible but must be proven in a Week-0 spike · ⚪ my own assumption or general knowledge, not verified here. Vendor pricing, model names and free tiers change quickly; every number below must be re-checked on the day Codex starts.

**Research limits (be aware):** I verified Azure pronunciation assessment, Gemini Live/API pricing pages, Indic Parler-TTS, wav2vec2/GOP literature and competitor summaries. I did **not** verify Supernova AI at all, did not read Duolingo/Speak/Praktika/ELSA official pages directly (competitor facts come from third-party review sites and are marked as such), and did not verify Telugu STT quality, Telugu cloud-TTS voice availability, or hosting free-tier terms.

**Revision 2 — what changed (this version supersedes revision 1 wherever they differ):**

- Product renamed **My English Companion**. Audience: adult English learners, especially Indian parents and Telugu speakers. Tone: mature, premium, welcoming; no mascots, no school-style screens.
- **Correction to revision 1:** it implied phoneme names and prosody scores were broadly available from Azure. Microsoft’s documentation limits prosody, syllable groups and phoneme names to en-US ✅. en-IN is a listed assessment locale ✅, but what it returns is unproven 🟡 (§8).
- Pronunciation evaluation protocol, locale strategy and re-checked pricing (§8, §20).
- New learning journey and an expanded, prioritised experience catalogue (§4, §16).
- Telugu system rebuilt around tiered, native-reviewed content (§10).
- Background worker specified in full (§6A).
- Roadmap, final decisions and explicit MVP scope rewritten (§17, §22, §23).
- Research added this revision: Azure pronunciation-assessment locale/feature tables, Azure Speech pricing and free tier (secondary sources only for price). Still **not** verified: Supernova AI, Telugu speech-to-text accuracy, Telugu text-to-speech voice availability, hosting free-tier terms.

---

## 1. Executive summary — the ten decisions that matter

1. **A guided journey, not a chatbot.** The home screen is a daily plan with one obvious button. Conversation is one step inside the plan, never the whole product.
2. **Turn-based voice first, streaming later.** A hesitant adult learner needs thinking time; always-listening models cut speakers off and tend to ‘clean up’ speech, which destroys the error evidence a tutor needs. Tap-to-talk (voice-note style) ships first; Gemini Live is an optional later mode.
3. **Pronunciation is capability-negotiated.** The assessment adapter reports what each locale actually returns (phoneme scores, phoneme names, prosody) and the interface shows only what came back. Whether Azure en-US or en-IN is used for drills is decided by a Week-0 evaluation on her own recordings, not by assumption (§8).
4. **Feedback is conservative.** One or two ‘sounds to practise’, only after repeated evidence, and accent is never treated as an error. Intelligibility is the goal.
5. **Stack unchanged, infrastructure leaner.** React/TypeScript PWA, Django/DRF on ASGI, PostgreSQL, one small VPS. No Celery or Redis: a Postgres-backed worker using row locking (§6A).
6. **Telugu in tiers.** Native-reviewed core content; machine-generated Telugu is labelled and feedback-tracked; Telugu audio is optional and off by default (§10).
7. **Visible, editable memory.** FSRS spaced repetition arrives in Phase 6; the MVP uses a simple fixed-interval revisit so it ships sooner.
8. **Every metric is measured.** Dashboard and weekly report are SQL aggregates over logged events; no model-generated scores.
9. **Privacy by default.** Raw audio is processed in memory and discarded; paid, non-training provider tiers for real learner data (Gemini’s free tier states content may be used to improve Google products ✅).
10. **Two release cuts.** v0.9 for her after Phase 4; v1.0 after Phase 6 (§23).

---

## 2. Product vision & PRD

**Positioning.** My English Companion is a calm, personal speaking coach for adults who understand more English than they feel able to say. *Learn. Practise. Speak with Confidence.* It is a structured daily journey with a tutor inside it, not a chat window with lessons attached.

**Primary user:** adult Telugu-speaking parent, intermediate English, low tech confidence, mid-range Android phone, variable network ⚪. **Secondary user:** family admin (you): sets up the account, reviews Telugu content, sees a gentle weekly summary. **Later audience:** other adult Indian learners and Telugu speakers.

**Product promise:** she opens the app, sees today’s plan and one large button, and is speaking within 90 seconds, without instructions. A session is 10–15 minutes: sounds warm-up → guided lesson → conversation → short review.

**Product principles**

1. One obvious next step on every screen.
2. Adult dignity: no cartoon mascots, no childish rewards, no scores that shame; corrections are recasts first, explanations on tap.
3. Telugu is a bridge, not a crutch: always available, gradually needed less.
4. Measured honesty: nothing on screen is a model-invented number.
5. Privacy: no stored audio by default, minimal personal data.
6. Short, repeatable sessions beat long, heroic ones.

**Requirements**

| ID | Requirement | Priority |
| --- | --- | --- |
| FR1 | Daily plan generated from goals, due revision and weak sounds; one primary button starts it | Must |
| FR2 | Guided real-life conversation (tutor plays the other participant), light in-flow correction, post-conversation review | Must |
| FR3 | Listen and repeat with pronunciation feedback within the limits in §8 | Must |
| FR4 | Speak about your day: guided personal prompts, follow-up questions, short summary | Must |
| FR5 | Correction review: transcript replay, corrections, ‘say it again’ drills built from her own sentences | Must |
| FR6 | Telugu support per §10: native-reviewed core explanations, bridge tool, adjustable assistance | Must (core 40 patterns in MVP) |
| FR7 | Visible, editable memory; data export and delete | Must |
| FR8 | Accessibility: large type, captions, speed control, one-hand layout | Must |
| FR9 | Offline-tolerant recording with upload retry | Must |
| FR10 | Guided speaking challenges | Should |
| FR11 | Spontaneous question challenges | Should |
| FR12 | Vocabulary through context | Should |
| FR13 | Personalised revision (fixed-interval in v0.9, FSRS in v1.0) | Should |
| FR14 | Milestones and weekly progress report (templated from measured data) | Should (basic in v0.9) |
| FR15 | Picture-based speaking | Could |
| FR16 | Interactive storytelling | Could (post-MVP) |

**Retained from revision 1 as differentiators:** ‘say it in Telugu, I’ll help you say it in English’ (FR6); conversations seeded from her real life such as cooking, family, health visits and travel (FR2/FR4); a phrasebook of sentences she can now say (milestone); opt-in Voice Diary and teach-back (post-MVP).

**Measured success indicators:** days practised per week; minutes spoken; completed daily plans; retry rate on sound drills; time from app open to first spoken turn (target ≤ 90 s on first run, observed); weekly self-reported confidence 1–5, labelled as self-reported.

**Non-goals for v1.0:** avatars with lip-sync, video, social features, exam preparation, languages other than English and Telugu, native apps, payments, real-time streaming conversation.

---

## 3. Competitor analysis (secondary sources)

| App | What it does best | Weakness / gap | What we adopt → improve |
| --- | --- | --- | --- |
| **ELSA Speak** | Phoneme-level pronunciation, 7,100+ activities ✅(third-party) | Reviewers report strict recognition flagging correct speech ✅(third-party); AI tutor/exam features gated to premium | Phoneme drills → add Telugu-L1-aware sequencing and intelligibility-based scoring |
| **Speak** | Structured curriculum; tutor explains why a phrase is awkward ✅(third-party) | Subscription \~$84/yr ✅(third-party); no Telugu support known ⚪ | ‘Why’ explanations → deliver in Telugu |
| **Praktika** | Animated tutor personas; tutor remembers goals/mistakes (premium) ✅(third-party) | Memory and feedback gated; avatar-first can feel childish to some adults ⚪ | Persona + memory → make memory transparent and free |
| **Duolingo** | Habit design, short loops (general knowledge ⚪) | Streak pressure; limited deep speaking | Short loops → gentle weekly rhythm |
| **Supernova AI** | **Not researched** — must be reviewed by you hands-on before finalising | — | — |

**Whitespace:** none of the above (as far as these sources show) combines Telugu-first explanations, L1-aware pronunciation training, and a memory the learner can see and edit.

---

## 4. Feature prioritisation

Value = expected speaking and pronunciation benefit for this learner. Cost = build effort and running cost per session. Both are my engineering judgements ⚪, to be revised with usage data.

| Experience | Learning value | Build cost | Running cost | Depends on | Decision |
| --- | --- | --- | --- | --- | --- |
| Daily real-life conversations | High | Medium | Medium (LLM + STT + TTS per turn) | persona, scenario spec, jobs | **MVP**: 3 scenarios, growing to 10 |
| Listen and repeat | High | Low–Medium | Medium (assessment audio) | assessment adapter (§8), cached reference audio | **MVP** |
| Conversation replay and correction review | High | Medium | Low (text; cached TTS) | persisted turns, error events, analysis job | **MVP**: transcript + corrections; her own audio replay only with opt-in |
| Speak about your day | High | Low | Medium | learner facts, prompt set | **MVP** |
| Guided speaking challenges | High | Low–Medium | Medium | curriculum items with model sentences | **v1.0** |
| Spontaneous question challenges | Medium–High | Low | Low–Medium | question bank, no-timer design | **v1.0** |
| Vocabulary through context | High | Medium | Low | words harvested from her conversations, revision queue | **v1.0** (fixed-interval revisit in v0.9) |
| Picture-based speaking | Medium | Medium–High (commissioned or licensed illustrations, content per image) | Low | illustration library | After v1.0 |
| Interactive storytelling | Medium | High (long-context state, safety, hard to evaluate) | High | scenario engine, memory | After v1.0 |

**Prioritisation rule:** build first what reuses one loop — *she speaks → transcript → recast → review*. Conversations, speak-about-your-day, guided challenges and spontaneous questions are all configurations of one **speaking-turn engine** (§7), so they are cheap after the first is built. Experiences that need new content pipelines (pictures) or hard-to-evaluate generation (storytelling) wait.

**Should / Could / Postpone (carried over):** Should — badges beyond five milestones, weekly report polish. Could — voice diary, Free Talk streaming mode, dynamic scenario generator. Postpone — avatar animation, leaderboards or social, payments, multiple tutor personas, offline model inference.

---

## 5. Technology verdicts

| Proposed | Verdict | Reason |
| --- | --- | --- |
| React + TS + Vite + Tailwind + Framer Motion | **Keep** | Mature; PWA via vite-plugin-pwa ⚪. Use Framer Motion sparingly (low-end Android). |
| PWA | **Keep, with caveat** | Mic via getUserMedia works in PWAs; iOS PWA mic/audio-session behaviour is historically fiddly 🟡 — test on her actual phone in Week 0. |
| Django + DRF | **Keep** | Admin, auth, migrations, ORM speed up a modular monolith. Run under ASGI (Uvicorn/Granian) so streaming and async provider calls are possible. |
| PostgreSQL | **Keep** | Use JSONB for AI payloads; pgvector only if retrieval is later needed. |
| Redis/Celery | **Defer** | Single-learner load does not justify it. Use a `job` table + one worker process (or a lightweight Postgres queue library). Add Redis only for rate limiting/queues when concurrency demands. |
| Vercel + Render | **Prefer one VPS + Docker Compose + Caddy** 🟡 | Free web tiers sleep and free DBs can expire (verify current terms ⚪). Cold start before her daily practice is a UX killer. A \~$5–8/mo VPS near India is predictable. |
| Gemini or interchangeable LLM | **Keep, behind adapter** | Flash-class model for replies; Gemini supports Telugu input/output in its Live API language list ✅. Free tier trains on your data ✅ → paid tier for real use. |
| Whisper-compatible STT | **Demote** | Fine for Telugu/English transcription in lessons, but it normalises speech and gives no pronunciation scores. Use Azure STT+PA for English speech; Whisper-class only as fallback/Telugu-input path 🟡. |
| Open-source everything | **Selective** | Open-source TTS for Telugu (Indic Parler-TTS covers Telugu and Indian-English voices ✅) needs a GPU for acceptable latency 🟡 — not viable on a cheap VPS. Use open source where cheap (FSRS, forced alignment research), paid APIs where quality is the product. |

---

## 6. System architecture (modular monolith)

```mermaid
flowchart LR
  subgraph Client[PWA - React/TS]
    UI[Screens + Tutor UI]
    REC[Recorder + VAD-lite]
    PLAY[Audio player]
    OFF[Offline queue + cache]
  end
  subgraph API[Django ASGI monolith]
    AUTH[accounts]
    LRN[learners]
    CUR[curriculum]
    CONV[conversations]
    PRON[pronunciation]
    BRG[telugu_bridge]
    ADP[adaptive]
    GAM[gamification]
    ANL[analytics]
    ORCH[ai_orchestration]
    PROV[providers adapters]
    JOBS[jobs worker]
  end
  DB[(PostgreSQL)]
  OBJ[(Object storage - optional audio, off by default)]
  LLM[LLM provider]
  STT[STT/PA provider]
  TTS[TTS provider]
  UI-->API
  REC-->CONV
  REC-->PRON
  CONV-->ORCH-->PROV
  PRON-->PROV
  PROV-->LLM
  PROV-->STT
  PROV-->TTS
  API-->DB
  JOBS-->DB
  API-.->OBJ
```

**Rules for the monolith:** each Django app owns its tables; cross-app calls go through a small `services.py` interface, never by importing another app’s models; `providers/` is the only place vendor SDKs are imported; business logic never sees vendor response shapes.

**Component responsibilities:** `accounts` identity/sessions · `learners` profile, preferences, consent, memory facts · `curriculum` units, lessons, activities, scenarios, vocabulary, phoneme inventory · `conversations` sessions, turns, summaries · `pronunciation` attempts, phoneme scores, drill generation · `telugu_bridge` bilingual content, L1-transfer rules, scaffolding level · `adaptive` mastery, FSRS scheduling, recommendation · `gamification` XP, missions, badges, weekly goals · `analytics` read-model aggregates only · `ai_orchestration` prompts, context assembly, schema validation, budget guards, fallbacks · `providers` adapters · `jobs` async analysis and summaries.

## 6A. Background job architecture

Background work is everything the learner is not waiting for. It runs in one long-lived Django worker process that uses PostgreSQL as the queue, with at-least-once delivery and idempotent effects. The interactive voice steps (STT, reply, TTS) are **not** jobs: they stay inside the request.

**Job table.** `id, kind, payload (ids only: never audio or personal text), status, priority, run_at, attempts, max_attempts, dedupe_key, concurrency_key, locked_by, lease_expires_at, last_error, last_error_class, created_at, finished_at`. Indexes: partial index on (priority, run\_at) where status is queued; unique partial index on `dedupe_key` where status is queued or running; index on `lease_expires_at` where status is running.

```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> running: claimed with SKIP LOCKED
  running --> succeeded: handler commits
  running --> queued: transient error or lease expired, with backoff
  running --> dead: permanent error or attempts exhausted
  dead --> queued: admin requeue
  succeeded --> [*]
```

**Polling and claiming.** Each worker thread loops: claim a small batch with one statement that selects due rows (queued, `run_at` ≤ now) ordered by priority then `run_at`, locks them with `FOR UPDATE SKIP LOCKED`, skips rows whose `concurrency_key` matches a running job, and marks them running with a 120-second lease and `attempts + 1`; then **commit immediately**, so no database transaction is held open during provider calls. Poll every 1 s while busy, backing off to 5 s when idle. An optional LISTEN/NOTIFY wake-up on enqueue needs a direct (non-pooled) connection; polling stays as the fallback ⚪. Default concurrency: 4 threads (the work is I/O-bound).

**Lease and heartbeat.** A running handler extends its lease every 30 s. A reaper (part of the scheduler tick) returns jobs whose lease expired — worker crash or redeploy — to queued, counting an attempt.

**Retries.** Transient failures (timeouts, connection resets, HTTP 429 honouring `Retry-After`, 5xx) retry after `min(15 s × 2^(attempt−1), 30 min)` with ±20% jitter; `max_attempts` is 5 (8 for reports). Permanent failures (schema validation still failing after one repair attempt, other 4xx, referenced row missing) go straight to dead. A provider budget cap delays the job to the next budget window without counting as a failure.

**Idempotency, three layers.** (1) Enqueue: a `dedupe_key` such as `analyze_turn:{turn_id}` makes a duplicate enqueue a no-op. (2) Handler: results are written in one transaction guarded by a unique constraint (one analysis per turn; one award per source; one weekly report per learner per ISO week), and the handler first checks whether its result already exists. (3) External calls are side-effect-free, so a rerun costs money, not correctness.

**Failed jobs.** Dead jobs are kept 30 days, listed in Django admin with a requeue action, and raise an alert (email or log hook) when any exist or when the oldest queued job is older than 10 minutes. Learner-facing degradation: if analysis is dead, conversation still works and the review screen shows the transcript with ‘corrections are still being prepared’. Succeeded jobs are purged after 14 days.

**Scheduling.** No cron daemon and no extra service. A scheduler tick runs every 60 s inside the workers, guarded by `pg_try_advisory_lock` so only one worker runs it. It re-queues expired leases and inserts due recurring jobs using dedupe keys that contain the time window (for example `weekly_report:{learner}:{iso_week}`), so a double tick cannot duplicate work. Schedules are stored as config rows (kind, rule, whether the rule uses the learner’s timezone).

**Locking summary.** `SKIP LOCKED` for claiming; advisory lock for the scheduler tick; `concurrency_key = learner_id` so two memory-affecting jobs for one learner never interleave; row-level `FOR UPDATE` on `learner_item_state` inside handlers that update mastery.

**Worker deployment.** Same Docker image as the web service, run as a separate Compose service with the worker command and `restart: unless-stopped`. One replica to start; more are safe because of row locking. On SIGTERM it stops claiming, lets in-flight jobs finish for up to 30 s, then releases unfinished jobs to queued without consuming an attempt. A heartbeat file feeds the container healthcheck; an admin-only endpoint reports queued count, oldest queued age and dead count. Migrations run before the worker restarts.

| Job kind | Trigger | Priority | Dedupe key | Max attempts |
| --- | --- | --- | --- | --- |
| analyze\_turn | after each turn | normal | analyze\_turn:{turn\_id} | 5 |
| summarize\_session | session end | normal | summarize:{session\_id} | 5 |
| update\_memory | after summary | normal, serialised per learner | memory:{session\_id} | 5 |
| schedule\_revisits | after analysis | normal | revisit:{turn\_id} | 5 |
| generate\_daily\_plan | first open or 04:00 local | high | plan:{learner}:{date} | 5 |
| weekly\_report | Sunday 18:00 local | low | weekly\_report:{learner}:{iso\_week} | 8 |
| retention\_purge, cost\_rollup, provider\_health, dead\_job\_alert | scheduled | low | kind + window | 3 |

**Limits and escape hatch.** One learner generates on the order of 100 jobs a day ⚪; a Postgres queue handles far more. `enqueue(kind, payload, dedupe_key, run_at)` is the only entry point, so Celery/Redis or a managed queue can replace the backend later without touching handlers. Do not add Redis for this reason alone. **Validation:** Week-0 soak test — kill the worker mid-job, confirm the lease expires, the job reruns once and no duplicate result is written.

---

## 7. Voice conversation pipeline

**Choice:** turn-based (record → upload → STT → LLM → TTS → play). Streaming speech-to-speech (Gemini Live) is documented with Telugu and Indian English support ✅ but has limits that matter here: audio sessions are time-limited (\~10–15 min depending on page/model, with context compression and session resumption options) ✅, structured JSON output is **not** supported in Live ✅ (so corrections would need a second channel), and verbatim error capture is unverified 🟡. It becomes a Phase-5+ optional mode.

```mermaid
sequenceDiagram
  participant U as Learner PWA
  participant A as Django API
  participant S as STT/PA adapter
  participant O as Orchestrator
  participant L as LLM adapter
  participant T as TTS adapter
  U->>A: POST /turns (audio blob, session id, turn idempotency key)
  A->>S: transcribe en-IN (no scoring by default, see section 8)
  S-->>A: verbatim transcript, word timings, scores
  A->>O: build context (profile, memory, last turns)
  O->>L: reply prompt (short, spoken, level-aware)
  L-->>O: reply text (+ optional Telugu hint)
  O->>T: synthesize
  T-->>A: audio
  A-->>U: transcript, reply text, audio URL (streamed)
  A--)A: enqueue analysis job (errors, vocab, memory, revisit schedule)
```

**Latency budget (target, 🟡 to be measured):** upload ≤0.5s · STT ≤1.5s · LLM first token ≤1s · TTS first audio ≤1s → \~3–4s perceived. Mitigations: stream LLM text to TTS sentence-by-sentence; show tutor ‘thinking’ animation immediately; cache TTS for fixed phrases; keep prompts compact (memory summary, not transcripts).

**Turn-taking:** user taps to start/stop (or optional auto-stop after 2.5s silence, adjustable in settings — default is manual to avoid cutting off pauses). Tutor can be interrupted with a tap (stops playback).

**Failure handling:** mic permission denied → plain-language screen with a picture of where to tap + ‘type instead’ fallback. Silence/low volume detected client-side (RMS threshold) → ‘I couldn’t hear you — try closer to the phone.’ Poor audio/empty STT → one auto-retry then gentle prompt. Network loss → recording kept in memory/IndexedDB, upload retried with idempotency key; UI shows ‘saved, will send when online’. LLM failure/rate limit → fallback provider; if all fail, tutor says a pre-recorded line and offers offline-capable pronunciation replay. Interrupted session → resumable from last persisted turn; session auto-summarised on next open.

---

## 8. Pronunciation assessment strategy

Pronunciation scoring uses Azure AI Speech behind an adapter, but **what it can return depends on the locale, and the evidence for en-IN is thin**. The design returns only what the engine actually delivers and chooses the locale with data from the intended learner.

**Documented capabilities by locale**

| Capability | en-US | en-IN | Evidence |
| --- | --- | --- | --- |
| Listed as a pronunciation-assessment locale | Yes | Yes (one of 33 locales) | ✅ Microsoft docs |
| Word-level accuracy | Yes | Expected, unproven | 🟡 |
| Phoneme-level scores | Yes | **Conflicting**: docs list phoneme level generally, but a Microsoft Q&A reply reports blank phoneme output for en-IN | 🟡 test it |
| Phoneme names (IPA or SAPI alphabet) | Yes | Not supported per docs | ✅ |
| Syllable-level results | Yes | Not supported per docs | ✅ |
| Spoken phoneme (what the engine heard) | Yes | Not supported per docs | ✅ |
| Prosody score | Yes | Not supported: docs say prosody is en-US only | ✅ |
| Fluency and completeness (full-text) | Yes | Unproven | 🟡 |
| Unscripted (conversation) assessment | Supported, uses a different STT model | Unproven | 🟡 |
| Interactive language-learning feature | en-US only | No | ✅ |
| Plain speech-to-text | Yes | Yes (en-IN listed) | ✅ |
| Neural English voices | Yes | Yes (en-IN-Kavya, Kunal, Prabhat, Aashi listed) | ✅ |

**What we therefore do not promise:** phoneme names such as ‘you said /v/ for /w/’ unless en-US assessment is the chosen drill locale; any prosody score for en-IN; any scored feedback on conversation turns. Intonation help for en-IN, if offered, is a **visual pitch-contour comparison we compute ourselves, with no score** 🟡 (prototype in Phase 4).

**Locale options to evaluate**

- **A. en-US drills**: full feature set, but the reference norm is American English. Risk: false corrections on features that are dialect norms rather than intelligibility problems (for example r-colouring, flapped t, vowel quality) ⚪.
- **B. en-IN drills**: more appropriate norm, fewer outputs, phoneme data unproven.
- **C. Hybrid**: en-IN for conversation recognition; drills use A or B, with feedback filtered through an **intelligibility allow-list** (sound contrasts that genuinely hinder understanding, such as v/w, vowel length, added vowels in clusters, stress placement). The initial allow-list is my hypothesis ⚪ and must be set with a teacher.

**Evaluation protocol (Week 0, before Phase 4 is built)**

1. **Recordings from the intended learner:** with her consent, three sessions on different days, on her own phone, through the production capture path (16 kHz mono). At least 90 items: 30 words, 40 sentences including target contrasts, 10 minimal-pair or stress items, 10 unscripted 30-second answers, plus 10 in a noisy room.
2. **Control speaker:** a fluent Indian-English speaker records the same 40 sentences. Any flag on clearly intelligible control speech is a false correction.
3. **Human labels:** an English teacher, ideally familiar with Indian English and Telugu, labels each word as fine, noticeable but intelligible, or hinders understanding, and names the sound. A second rater labels 20% to measure agreement (Cohen’s kappa). Low agreement means the labels are a weak ground truth and thresholds stay conservative.
4. **Runs:** every recording through A and B, each twice to measure repeatability; raw JSON stored for analysis.
5. **Metrics fixed in advance:** feature coverage (share of attempts returning phoneme data); precision and recall of ‘needs work’ flags against ‘hinders understanding’; false-flag rate on the control speaker; test–retest score difference; rank correlation between word scores and teacher ratings; degradation on noisy audio; latency p50/p95 for 3–8 s clips.
6. **Provisional pass criteria (my starting proposals ⚪, written down before looking at results):** flag precision ≥ 70%; false flags ≤ 10% of control-speaker words; median test–retest difference ≤ 5 points; phoneme data present in ≥ 95% of attempts if phoneme feedback is to be shown.
7. **Decision:** A passes → en-US drills with allow-list. Only B passes → en-IN word-level feedback plus our own focus-sound logic from repeated word errors. Neither passes → v0.9 ships ‘listen, repeat, compare’ with visual contours and no scored phoneme feedback, and a fallback spike starts on open-source phoneme recognition and goodness-of-pronunciation methods. Research shows such models can correlate with human intelligibility ratings, including on Indian-accented speech ✅, but per-phoneme verdicts are not consistently reliable ✅.
8. **Cost:** roughly 15–20 minutes of audio per configuration pass, about 1–1.5 hours in total — inside the Azure free allowance (below).

**Production pipeline**

```mermaid
flowchart TD
  A[Mic audio 16 kHz mono, held in memory] --> B{Context}
  B -->|Listen and repeat, or say-it-again drill| C[Scripted assessment, locale from config]
  B -->|Conversation turn| D[STT en-IN, no scoring by default]
  C --> E[Adapter normalises result and sets capability flags]
  D --> L[Transcript and word timings]
  E --> F[Store attempt and observations]
  F --> G[Rule engine: allow-list and repeat evidence]
  G --> H[Feedback card: 1-2 sounds, reference audio, Telugu tip]
  G --> I[Revision queue]
  L --> J[Pace from word timings]
  L --> K[Her own corrected sentences become say-it-again drills]
  K --> C
```

**Adapter contract.** One normalised result: locale used, reference text, words (text, accuracy, error type, start and duration, optional phonemes), full-text scores (accuracy, fluency, completeness, optional prosody) and **capability flags** (phoneme scores, phoneme names, syllables, prosody). The interface renders a component only if its flag is true; it never shows a placeholder score.

**Conversation turns are not scored by default**, because unscripted assessment is unproven for en-IN and adds cost. Instead, errors found in her sentences become scripted ‘say it again’ drills, which is the more reliable mode.

**False-correction controls**

- A sound enters ‘sounds to practise’ only after ≥ 3 low observations across ≥ 2 days, only if it is on the allow-list, and at most two at a time.
- Wording is ‘try this sound again’, never ‘wrong’; no numeric score is shown, only her own trend (‘getting clearer’).
- Every flag has a ‘that sounded fine’ button. Presses are logged and reviewed when thresholds are tuned.
- Reference voice is selectable (Indian, British, American English); reference audio at three speeds; side-by-side playback of reference and her attempt, with her attempt held in browser memory only.
- Pace is computed from word timings (needs per-word timestamps from the speech service 🟡). Research suggests highly intelligible L2 speakers cluster around 2–4 syllables per second ✅, so it is shown as a soft guide, not a score.

**Pricing re-checked (rates vary by region; confirm in the Azure calculator for the chosen region)**

- Real-time standard speech-to-text: about $1.00 per audio hour (several secondary sources ✅).
- Pronunciation assessment: Microsoft’s docs say it costs the same as speech-to-text on pay-as-you-go ✅. Some third-party pages list an extra $0.30 per hour per feature for real-time use, and a Microsoft Q&A reply cites $1.32 per hour. **Plan on $1.00–$1.60 per assessed hour until confirmed.**
- Free tier (F0): 5 audio hours per month of speech-to-text (shared with custom speech) and 0.5 million neural TTS characters per month; no SLA and limited concurrency (secondary sources ✅). Fine for the Week-0 evaluation and development, not for daily use.
- Neural TTS: about $16 per million characters (secondary ✅).
- Short-audio REST pronunciation is limited to 30 seconds (Q&A ✅); longer audio needs continuous mode ✅.
- Budget consequence: assessing only drills (\~5 min a day ≈ 2.5 hours a month) costs about $3–4 a month; assessing every conversation minute would multiply that, which is a second reason not to score conversation turns.

---

## 9. AI orchestration

- **Adapters:** `LLMProvider.generate(prompt, schema?)`, `SpeechProvider.transcribe()/assess()`, `TTSProvider.synthesize(voice, text, rate)`, `TranslationProvider` (LLM-backed first). Provider chosen by config + health + budget; automatic fallback chain; each call logged (latency, tokens, cost estimate, error class) in `provider_call_log`.
- **Prompt registry:** versioned prompt files with tests (`reply_v3`, `analysis_v2`, `scenario_gen_v1`). Persona bible lives in one file: warm, patient, short sentences, never sarcastic, recasts errors before explaining.
- **Reply call:** inputs = persona, level, Telugu-scaffold level, today’s goal, 5–8 memory facts, last 6 turns, rolling summary. Output: ≤2 spoken sentences + one follow-up question.
- **Analysis call (async):** structured JSON validated with Pydantic: errors\[{type, original, corrected, rule\_id, telugu\_explanation\_key}\], new\_vocab\[\], memory\_updates\[\], confidence\_signals. Invalid JSON → one repair retry → discard (never fabricate).
- **Scenario engine:** scenario = data (setting, roles, goals, key phrases, difficulty, hidden complications, success criteria). LLM generates *variations* of reviewed templates; new scenarios enter a ‘draft’ state, reviewed once by you before unlock.
- **Guards:** per-user daily token/audio budget, rate-limit backoff with jitter, response length caps, profanity/safety filter on tutor output, prompt-injection hygiene (learner text is data, never instructions).
- **Quality control:** golden-conversation regression set (30 scripted learner turns with expected correction types), run on every prompt/model change.

---

## 10. Telugu–English bridge

Telugu support is a **tiered content system with a review workflow**, not a translation feature attached to the tutor. Machine-generated Telugu is never assumed accurate.

| Tier | Content | Source | When shown | Gate |
| --- | --- | --- | --- | --- |
| A. Foundation | \~150 grammar and pronunciation explanations, \~500 core words with meaning and example, \~40 translation-mistake cards, all interface strings | Written or edited by a native Telugu speaker who also knows English teaching; an LLM may draft, a human approves | Always the first explanation of a concept | Only `approved` content renders |
| B. Dynamic | Explanations of her own sentences, new vocabulary, bridge-tool output | LLM-generated with a glossary and templates | When no Tier A item matches, or on ‘explain more’; marked ‘auto-generated’ | Feedback-tracked and sampled for review |

**Review workflow.** Status: draft → machine-drafted → in review → approved or rejected, with reviewer, date and version. Reviewer checklist: meaning preserved; natural, respectful register; no literal word-for-word calques; neutral standard Telugu, with regional variants (coastal Andhra, Telangana) noted rather than silently chosen ⚪; correct script; example sentences natural. The first Tier A batch (the \~40 patterns needed for the MVP) is reviewed before Phase 3 ships.

```mermaid
flowchart LR
  E[Error event with rule id] --> Q{Approved Tier A item for this rule?}
  Q -->|Yes| A[Render Tier A with her own words substituted]
  Q -->|No| B[Generate Tier B, label auto-generated]
  A --> S[Show at her assistance level]
  B --> S
  S --> F[Was this clear? feedback]
```

**How each requested capability works**

1. **Telugu explanations.** Chosen by `rule_id` from a controlled taxonomy (\~80 rules); the LLM must output a rule id, not free-text grammar names, and ‘other’ when unsure. Format: one Telugu line, an English example pair, the common mistake, one tip; ≤ 60 words.
2. **Natural Telugu-to-English conversion (bridge tool).** Typed Telugu is the default input; spoken Telugu stays optional until its accuracy is measured 🟡 (Gemini Live lists te-IN ✅, accuracy on her speech untested). Flow: restate the meaning in English so she can confirm it → offer two natural versions (everyday, polite) at her level → a short Telugu note on why they differ → she repeats her chosen sentence → it becomes a drill. Safeguard: back-translate to Telugu and compare meaning; a mismatch lowers confidence and shows ‘want another version?’. This is a heuristic, not proof of correctness.
3. **Common translation mistakes.** A reviewed catalogue: Telugu pattern → typical English error → fix → explanation in both languages. Seed hypotheses ⚪, to be validated by a teacher: SOV-to-SVO word order, missing articles, postpositions versus prepositions (in/on/at), tense and aspect transfer, plural of uncountables (‘advices’), and common Indian-English constructions. Cards separate ‘incorrect’ from ‘may sound unusual to some listeners’, and she chooses her target variety (international/neutral by default). The ranking of cards is re-ordered by her own logged errors.
4. **Context-aware grammar explanations.** The explanation reuses **her own sentence**: Tier A templates are filled by deterministic substitution of her words, not free generation. No rule match → Tier B with a label and a ‘was this clear?’ prompt.
5. **Optional Telugu audio.** Off by default. Tier A audio is generated once, checked by listening, and stored as static files (cheap and consistent); no Tier B audio in v1.0. Voice is chosen by a listening test with her. Candidates, none verified for naturalness: cloud neural Telugu voices (Azure, Google) 🟡; Indic Parler-TTS, which lists Telugu among supported languages ✅ but needs a GPU 🟡; human-recorded audio for the top 50 explanations is the quality option.
6. **Adjustable assistance.** Three independent settings: explanation language (Telugu, Telugu + English, English); when Telugu appears (always, on tap, never); instruction language inside activities. Default for the first two weeks: Telugu + English, shown automatically for new concepts, on tap for repeats.
7. **Gradual transition to English.** Four levels: L0 Telugu-first, L1 bilingual, L2 English with Telugu on tap, L3 English only with Telugu on request. **English-only trials:** about once per session an already-seen concept is explained in English first, with ‘Show Telugu’ available. When, over her last 10 trials, she taps Telugu in ≤ 20% and uses the concept correctly the next day in ≥ 80% (thresholds ⚪), the app **suggests** the next level; she accepts or declines and can move back any time. Nothing is reduced silently.

**Quality evaluation of generated Telugu.** Build a golden set of 100 Telugu-to-English cases and 100 English-to-Telugu explanation cases, rated by a native judge on meaning, naturalness and tone (3 levels). A Tier B category is enabled only if ≥ 90% are acceptable; re-run on every model or prompt change. In production, a category whose ‘Telugu unclear’ rate exceeds 15% is automatically disabled and falls back to English plus Tier A links (thresholds ⚪).

**Typography.** Noto Sans Telugu bundled with the app (not loaded from a CDN, so it works offline), body ≥ 18 px, line height ≥ 1.7, never mixed-script in one line where avoidable.

**Data additions:** `telugu_content(key, kind, text_te, text_en, status, reviewer_id, reviewed_at, version)`, `translation_mistake(pattern, te_description, wrong_en, right_en, rule_id, status)`, `content_feedback(learner_id, content_key, kind)`, and assistance settings in `learner_profile`.

---

## 11. Learner memory & adaptive learning

**Memory layers**

1. **Profile & facts** (structured, editable): name, goals, interests, family names she mentioned, preferred topics, pace, Telugu level. Each fact has source turn, confidence, timestamp, ‘she can delete it’.
2. **Error ledger:** normalised error types with counts, first/last seen, example sentences.
3. **Session summaries:** 3–5 lines per session generated by the analysis job.
4. **Skill state:** FSRS card per item. Context assembly takes top-N facts by relevance/recency + top 3 open weaknesses + last summary. No raw transcript search in v1.

**Mastery model** (items = vocabulary word, phoneme, grammar pattern): each item stores FSRS state (stability, difficulty, due) ✅(algorithm is open-source ⚪ verify licence) plus evidence counters. Status: *New → Seen → Practising → Reliable → Mastered*. ‘Mastered’ requires ≥4 correct unprompted uses across ≥3 days *including one in conversation*. Pronunciation items use recent-window averages of PA scores and require repeat observations (see §8).

**Recommender (rules first, ML later):** daily plan = 1 due-review set (≤8 items) + 1 weak-area drill + 1 conversation/roleplay matched to unlocked scenarios + 1 ‘fun’ activity; skip anything repeated >2 days running; adjust difficulty by last-7-day success rate (target \~70–85%).

**Recognition (adult, not game-like):** no points or levels on the main screens. Recognition comes from *milestones* (first full conversation, 30 minutes spoken, first full week of practice, 25 sentences in her phrasebook), a *weekly rhythm ring* (days practised toward her own goal, with automatic protection so one missed day never breaks anything), completed *journey chapters*, and a *phrasebook* of sentences she has said well. Practice time is counted internally for analytics but not displayed as a score. Celebrations are a calm card of at most 3 seconds, skippable, with sound off by default. No loss language, no hearts, no leaderboards.

**Dashboard (all from logged events):** this week’s days practised, minutes spoken (sum of recorded audio durations), new words reached ‘Practising’, sounds improved (trend of her own scores), conversations completed, next goal. Empty states say ‘Not enough data yet’ instead of a made-up number.

---

## 12. Database schema (PostgreSQL)

```mermaid
erDiagram
  USER ||--|| LEARNER_PROFILE : has
  USER ||--o{ SESSION : starts
  LEARNER_PROFILE ||--o{ MEMORY_FACT : remembers
  SESSION ||--o{ TURN : contains
  SESSION ||--o| SESSION_SUMMARY : summarised_by
  TURN ||--o{ ERROR_EVENT : yields
  TURN ||--o| PRONUNCIATION_ATTEMPT : may_have
  PRONUNCIATION_ATTEMPT ||--o{ PHONEME_OBSERVATION : details
  CURRICULUM_ITEM ||--o{ LEARNER_ITEM_STATE : tracked_as
  LEARNER_PROFILE ||--o{ LEARNER_ITEM_STATE : owns
  LEARNER_ITEM_STATE ||--o{ REVIEW_EVENT : logs
  SCENARIO ||--o{ SESSION : used_in
  LEARNER_PROFILE ||--o{ XP_EVENT : earns
  LEARNER_PROFILE ||--o{ BADGE_AWARD : receives
  LEARNER_PROFILE ||--o{ MISSION : assigned
```

**Key tables (essential columns):**

- `user(id, email_or_login, created_at, consent_version, deleted_at)`
- `learner_profile(user_id, display_name, goals JSONB, telugu_scaffold_level, voice_prefs JSONB, daily_minutes_goal, timezone)`
- `memory_fact(id, learner_id, kind, text, source_turn_id, confidence, deleted_at)`
- `session(id, learner_id, kind[chat|roleplay|drill|lesson], scenario_id, started_at, ended_at, status)`
- `turn(id, session_id, idx, role, text, text_telugu, audio_ms, provider_meta JSONB, idempotency_key UNIQUE)`
- `error_event(id, turn_id, type, rule_id, original, corrected, explained_at_level)`
- `pronunciation_attempt(id, learner_id, reference_text, engine, accuracy, fluency, completeness, prosody NULL, audio_ms, created_at)`
- `phoneme_observation(attempt_id, word, phoneme, score, expected, observed NULL)`
- `curriculum_item(id, kind[word|phoneme|grammar|phrase], payload JSONB, telugu JSONB, review_status)`
- `learner_item_state(learner_id, item_id, fsrs_state JSONB, due_at, status, evidence JSONB)`
- `review_event(id, state_id, rating, source, at)`
- `scenario(id, spec JSONB, difficulty, status[draft|approved], unlock_rule JSONB)`
- `xp_event`, `mission`, `badge_award`, `weekly_goal`
- `job(id, kind, payload, run_at, attempts, status, last_error)`
- `provider_call_log(id, provider, op, latency_ms, tokens_in, tokens_out, cost_est, error_class, at)`

All learner-owned tables carry `learner_id` and are filtered through one queryset manager to prevent cross-learner leakage from day one.

**Revision 2 additions:** `daily_plan(id, learner_id, date, kind[full|quick], status)`; `plan_step(plan_id, idx, kind[sounds|lesson|conversation|review], ref, status, started_at, completed_at)`; `session_summary(session_id, text, facts JSONB)`; `focus_sound(learner_id, target, status, evidence_count, first_seen, last_seen, dismissed_at)`; `pronunciation_flag_feedback(attempt_id, target, kind[sounded_fine|helpful])`; `milestone(learner_id, key, achieved_at)`; `phrasebook_entry(learner_id, text, source_turn_id, added_at)`; `weekly_report(learner_id, iso_week, facts JSONB, UNIQUE on learner and week)`; Telugu tables from §10; job columns from §6A (`dedupe_key`, `concurrency_key`, `lease_expires_at`, `last_error_class`) with the partial unique index. `curriculum_item.kind` also covers challenge, question, story and picture. Assistance settings live in `learner_profile`.

---

## 13. API specification (REST, JSON, `/api/v1`)

| Area | Endpoint | Purpose |
| --- | --- | --- |
| Auth | `POST /auth/login`, `/auth/logout`, `GET /auth/me` | session auth |
| Profile | `GET/PATCH /learner`, `GET/DELETE /learner/memory`, `POST /learner/export`, `DELETE /learner` | profile, visible memory, data export/delete |
| Onboarding | `POST /onboarding/placement/turn` | short guided chat to set level and interests |
| Today | `GET /today` | daily plan + mission |
| Sessions | `POST /sessions`, `GET /sessions/{id}`, `POST /sessions/{id}/end` | lifecycle |
| Turns | `POST /sessions/{id}/turns` (multipart audio or text; `Idempotency-Key` header) | main voice loop; returns transcript, reply, audio ref |
| Audio | `GET /tts?text_id=…` (streamed, cacheable) | reply and reference audio |
| Pronunciation | `GET /pronunciation/drills/next`, `POST /pronunciation/attempts` (audio + reference\_id), `GET /pronunciation/focus-sounds` | studio |
| Lessons | `GET /lessons/{id}`, `POST /activities/{id}/answer` | interactive activities |
| Scenarios | `GET /scenarios`, `POST /scenarios/{id}/start` | roleplay worlds |
| Bridge | `POST /bridge/telugu-to-english`, `POST /bridge/explain` | bridge tools |
| Review | `GET /review/queue`, `POST /review/{state_id}/answer` | FSRS |
| Progress | `GET /progress/summary`, `/progress/weekly`, `/progress/sounds` | dashboard read models |
| Gamification | `GET /missions`, `GET /badges` |  |
| Feedback | `POST /feedback` (‘confusing’, ‘too hard’, ‘Telugu unclear’) | content quality loop |
| Health | `GET /healthz`, `GET /providers/health` (admin) |  |

Conventions: problem+json errors with stable `code` (e.g. `stt_empty`, `rate_limited`, `provider_unavailable`) that the UI maps to friendly messages; cursor pagination; OpenAPI generated from DRF and used to generate the TS client.

**Revision 2 additions:** `GET /today/plan`; `POST /plan/steps/{id}/start` and `/complete`; `GET /sessions/{id}/review` (transcript, corrections, say-it-again drills); `POST /pronunciation/flags/{id}/feedback` (‘that sounded fine’); `GET /pronunciation/capabilities` (what the chosen locale returns, so the client renders only that); `GET /progress/weekly-report/{iso_week}`; `GET /milestones`; `GET /phrasebook`; `GET/PATCH /learner/assistance`; admin-only `GET /admin/queue-status` (queued, oldest age, dead). Telugu content is edited through Django admin with version history.

---

## 14. Authentication, security & privacy

- **Auth:** v1 = family-admin setup + long-lived secure cookie session; login via email magic link or Google sign-in (via django-allauth ⚪). Avoid SMS OTP (cost, deliverability). Rotate sessions, HttpOnly/SameSite cookies, CSRF protection.
- **Audio:** captured with explicit mic prompt explained in Telugu+English; uploaded over TLS; processed in memory; **not persisted by default**. Vendor retention settings must be checked per provider before launch 🟡. Voice Diary clips are opt-in, per-clip, encrypted at rest, deletable.
- **Data minimisation:** no phone number, address or birth date. Store transcripts (needed for learning) with a retention setting (default 12 months) and an ‘erase everything’ button.
- **LLM data hygiene:** use paid/non-training tiers for real users; send only first name and necessary facts; never send raw IDs or emails.
- **Secrets & ops:** keys in environment/secret manager, never in the PWA; per-user rate limits; dependency scanning; encrypted DB backups; audit log for admin access.
- **Scale-up compliance:** India’s DPDP Act, 2023 and GDPR-style duties (consent records, deletion, breach process, children’s data) must be reviewed by counsel before onboarding other learners ⚪.

---

## 15. Frontend & backend structure

**Frontend (feature-sliced):**

```
web/src/
  app/            routes, providers, PWA registration
  features/       today, tutor-chat, pronunciation, lessons, roleplay, bridge, progress, onboarding, settings
  shared/ui/      design-system components (Button, BigMic, Card, Sheet, ProgressRing)
  shared/audio/   recorder, silence detection, player, waveform
  shared/api/     generated OpenAPI client, error mapping, offline queue
  shared/i18n/    en, te strings
  shared/state/   TanStack Query + small Zustand stores
  assets/         illustrations, Lottie tutor states, fonts
```

**Backend:**

```
server/
  config/         settings (base/dev/prod), asgi.py
  apps/ accounts learners curriculum conversations pronunciation telugu_bridge adaptive gamification analytics
  ai/             orchestration, prompts/, schemas/, evals/
  providers/      llm/ stt/ tts/ assessment/ (base.py + one module per vendor + fakes for tests)
  jobs/           worker, handlers/
  common/         permissions, errors, idempotency, logging
  tests/
```

---

## 16. Learning journey, UX architecture and design system

**The learning journey**

- **Journey and chapters.** Four stages: *Foundations*, *Everyday Life*, *Expressing Yourself*, *Independence*. Each holds 6–8 chapters of 1–2 weeks built on a real-life theme (market and shopping, family and friends, clinic and health, travel and directions, phone calls). A placement conversation sets the starting point. Chapters are recommended in order but never lock her out; only the harder roleplay scenarios unlock through milestones.
- **Weekly rhythm.** Five themed daily plans, one ‘Speak about your week’ session and a weekly report. Any day can be skipped; the plan rolls forward without penalty.
- **Daily plan, 10–15 minutes, four steps:** (1) Sounds warm-up — listen and repeat, \~3 min; (2) Guided lesson — vocabulary in context or a guided speaking challenge, \~4 min; (3) Conversation — a scenario or speak about your day, \~5 min; (4) Review — correction review plus due revision, \~3 min. A ‘Quick 5 minutes’ variant (steps 1 and 3) exists for low-energy days. The plan is built by rules from the chapter theme, due revision, her top weak sound and variety (§11).
- **Always knowing what is next.** A persistent step header (‘Step 2 of 4 · Guided lesson’); each finished step reveals the next with one button; leaving mid-plan saves the position and Today shows ‘Continue where you left off’.
- **Personalised revision.** The Review step draws up to 8 items from words, sounds and her own corrected sentences: fixed intervals (1, 3, 7, 14 days) in v0.9, FSRS in v1.0.
- **Milestones and weekly report.** The report shows days practised, minutes spoken, conversations completed, new phrasebook sentences, one sound trending better, and one suggestion for next week. Every figure is a SQL aggregate; the text is a template. Optionally an LLM may rephrase the tone only if a validator confirms that every number in its output matches the facts supplied ⚪; the default is the plain template.

**Interface architecture**

- **Navigation:** four tabs — *Today*, *Practise*, *Progress*, *Me*. Today is the default and the only place she must understand. Practise is the free-choice library (conversations, sounds, words, challenges). Progress holds the week view, milestones, phrasebook and reports. Me holds Telugu help, text size, voice speed, ‘what I remember’, privacy and help.
- **Screens:** first-run (3 screens + voice check), Today, plan-step player, conversation (scenario intro → live → review), sound drill, review, Practise library, Progress, weekly report, memory, settings.
- **Step template:** what you will do → tutor line (audio, caption, replay, speed) → action area (microphone or choices) → feedback (one thing done well, one gentle tip) → Continue.
- **Primary-action rule:** exactly one filled primary button per screen, ≥ 64 px high, anchored at the bottom within thumb reach; secondary actions are text buttons; destructive actions ask for confirmation.
- **First run:** no tutorial. Today greets her and offers a first 5-minute practice; the voice check doubles as microphone permission and volume test, with a plain-language explanation (English and Telugu) shown before the browser prompt. **Acceptance:** first spoken turn within 90 seconds, observed, without help.

**Design system (adult and premium)**

- **Colour** (starting proposals ⚪, verify contrast): ivory background #FAF6EF; deep ink-teal primary #12433F; slate text #1F2A2E; restrained terracotta accent #C4572F for the primary action highlight; muted gold #D9A441 for milestones only. Red appears only for errors that need action; corrections use calm amber. Body text ≥ 7:1 contrast where possible, nothing below 4.5:1.
- **Typography:** editorial serif (Source Serif 4 or similar) for headings; Inter or Source Sans 3 for interface text; Noto Sans Telugu bundled. Body 18–20 px, headings 28–34 px, text follows the phone’s font-size setting up to 200% with layouts that reflow.
- **Illustration:** commissioned or properly licensed editorial line-and-wash scenes of adult daily life (market, clinic, kitchen, airport); one consistent palette; no cartoon characters or mascots.
- **Tutor presence:** a named tutor with a monogram portrait and a *voice orb* — a soft ring with four states (resting, listening, thinking, speaking). No animated face.
- **Motion:** 200–300 ms ease-out; progress rings fill; milestone card fades up; honours reduced-motion; no confetti, no bouncing.
- **Components:** BigMic (≥ 96 px; ready, listening with live level, sending), StepHeader, TutorLine, FeedbackCard, SoundCard (reference vs her attempt), ProgressRing, PlanCard, MilestoneCard, Telugu help bottom sheet, SettingsRow.
- **Accessibility floor:** WCAG 2.2 AA; touch targets ≥ 56 px; captions for all tutor audio; speed 0.7×, 0.85×, 1×; screen-reader labels; no time-limited tasks; visual and haptic mic-state feedback; one-hand reach; high-contrast mode.
- **Voice of the copy:** respectful, plain, warm. ‘Let’s practise’, not ‘Amazing job!!!’. Avoid ‘wrong’, ‘failed’, ‘streak lost’, ‘level up’.
- **Validation:** a five-task usability session with her at the end of every phase, recording task success without help, time to first speech and hesitation points; findings change the design before the next phase starts.

---

## 17. Roadmap

**Week 0 — de-risking spikes (1–2 weeks, before Phase 1 is committed).** S1: PWA recording and playback on her actual phone, including the permission flow and returning from background. S2: pronunciation evaluation and locale decision (§8). S3: native review of the first 40 Tier A Telugu items and a listening test of candidate Telugu voices (§10). S4: end-to-end latency from her network. S5: provider terms — retention, training use, region — for the speech and language providers. S6: worker kill test (§6A). **Exit gate:** each result is written into §22 as a decision before Phase 1 continues.

| Phase | Scope | Main components | Database / API | Acceptance | Tests |
| --- | --- | --- | --- | --- | --- |
| 1 Foundation and design system | Repo, CI, PWA shell, four-tab navigation, design tokens and components, auth, worker skeleton, backups and cost caps | React shell, Django ASGI, Compose, worker, job table | user, learner\_profile, job; /auth, /learner, /healthz | Installs on her phone; Lighthouse PWA and accessibility ≥ 90; worker kill test passes | unit, accessibility, visual snapshots, worker soak |
| 2 Onboarding and Today shell | First run, consent, voice check, placement conversation, rule-based daily plan with step player | onboarding flow, plan generator, Tier A interface strings | memory\_fact, daily\_plan, plan\_step; /onboarding, /today | First spoken turn ≤ 90 s observed; a plan always exists | e2e, usability session |
| 3 Conversation experiences and review | Tap-to-talk loop, 3 scenarios, speak about your day, async analysis, correction review, core 40 Tier A Telugu hints | speaking-turn engine, orchestrator, STT/LLM/TTS adapters, analysis jobs | session, turn, error\_event, session\_summary; /sessions, /turns, review endpoint | Perceived latency p50 ≤ 4 s, p90 ≤ 7 s on her network; offline retry works; mic-denied path usable; no raw audio persisted | contract tests with recorded fakes, chaos tests, golden conversations |
| 4 Sounds (listen and repeat) | Drills, reference audio, feedback per the §8 decision, say-it-again drills from her corrections, focus sounds, weekly report v0 and five milestones | assessment adapter with capability flags, rule engine, allow-list | pronunciation\_attempt, phoneme\_observation (nullable), focus\_sound, milestone; /pronunciation/\*, /progress/weekly | Meets the §8 criteria on her data; interface shows only returned capabilities; ‘sounded fine’ presses are logged | evaluation-set regression, capability-flag tests |
| **v0.9 released to her after Phase 4** |  |  |  |  |  |
| 5 Guided lessons and Telugu bridge | Guided speaking challenges, spontaneous questions, vocabulary in context, bridge tool, Tier A to \~150 items, assistance settings and English-only trials | curriculum engine, bridge service | curriculum\_item, telugu\_content, translation\_mistake, content\_feedback; /lessons, /bridge, /feedback | Reviewer sign-off on Tier A; golden-set ≥ 90% acceptable for every enabled Tier B category | content lint, Telugu golden evaluation |
| 6 Revision, milestones, progress | FSRS revision, recommender v2, phrasebook, full progress and weekly report | adaptive module, analytics read models | learner\_item\_state, review\_event; /review, /progress/\* | Due queue correct; every figure reproducible by SQL; no negative wording | scheduling property tests, reconciliation tests |
| **v1.0 after Phase 6** |  |  |  |  |  |
| 7 Content expansion | Scenarios to 10, picture-based speaking, optional Free Talk streaming | scenario editor, image library, streaming adapter | scenario; /scenarios | Each scenario completes and summarises; picture content reviewed | content review, e2e |
| 8 Pre-public hardening | Security review, export and delete, restore drill, load and cost alarms, legal review before other learners | — | — | Restore drill passed; budget alarms fire; export and delete verified | pen-test checklist, soak test |
| 9 After v1.0 | Interactive storytelling, voice diary, multi-learner, subscription | — | — | Scoped separately | — |

**Security baseline** (HTTPS, auth, backups, spend caps, no stored audio) is part of Phase 1 and every phase, because the app holds real family data from the start; Phase 8 is the extra review needed before anyone else uses it. Each phase ends with the usability session in §16 and a cost report from `provider_call_log`.

---

## 18. Testing strategy

- Provider **fakes** that replay recorded real responses (no invented scores in production code; fakes live only in test packages).
- Contract tests per adapter against the live vendor on a nightly schedule.
- Audio test corpus: quiet, noisy, clipped, whispered, silence, long pause, Indian-English accented samples.
- Evaluation harness for prompts and PA thresholds with versioned datasets.
- Playwright e2e on emulated low-end Android + throttled network; manual testing on her actual phone each phase.
- Usability test with her every 1–2 weeks (5 tasks, observe silently, note hesitation points).
- Telugu content: native-reader checklist per release.

---

## 19. Deployment architecture

```mermaid
flowchart LR
  U[Phone PWA] --> CF[CDN / static hosting for web build]
  U --> CADDY[Caddy TLS reverse proxy]
  subgraph VPS[Single VPS - Docker Compose]
    CADDY --> WEB[Django ASGI x2 workers]
    WEB --> PG[(Postgres)]
    JOB[Job worker] --> PG
  end
  WEB --> EXT[LLM / Speech / TTS APIs]
  PG --> BK[Encrypted nightly backup to object storage]
```

Static PWA on any free CDN (Cloudflare Pages/Netlify/Vercel are all fine for static ⚪). API on the VPS in the nearest region to India (Singapore or Mumbai-area if offered 🟡). Error tracking (Sentry free tier ⚪), uptime check, provider cost dashboard from `provider_call_log`. CI: GitHub Actions → build images → SSH/compose pull. Scale path: managed Postgres → second app node → Redis/queue → split `providers`/audio into a worker service only if measured need.

---

## 20. Cost estimate (one learner, \~20 min speaking/day) — assumptions, verify before building

| Item | Estimate per month | Basis |
| --- | --- | --- |
| LLM (reply + analysis) | \~$2–6 | \~30 turns a day; Flash-class prices on Google’s page were roughly $0.4–0.75 per million input tokens and $1.9–3.75 per million output tokens, with scheduled price changes ✅; model names there change often |
| Conversation speech-to-text | \~$10 | \~20 min a day ≈ 10 h at \~$1.00/h ✅ (secondary). A cheaper path may exist for conversation (secondary sources list \~$0.36/h fast transcription) but is unverified for this use |
| Drill pronunciation assessment | \~$3–4 | \~5 min a day ≈ 2.5 h at $1.00–$1.60/h (sources disagree, §8) |
| English TTS | \~$1–3 | \~180k characters a month at \~$16 per million ✅ (secondary), less with caching of fixed audio |
| Telugu audio | one-off, small | Tier A prerecorded or pre-generated static files |
| VPS, backups, domain | \~$7–12 ⚪ |  |
| **Total** | **\~$23–35** | Higher than revision 1 because conversation recognition is now costed in. Free tiers help during development only: the Azure free tier is 5 audio hours a month with no SLA, and the Gemini free tier may train on content ✅ |

**Ways to lower it without hurting quality:** score drills only (not conversation); keep turns short; cache all fixed TTS; test a cheaper recognition path for conversation against her recordings before adopting it.

**At scale** speech is the dominant cost: roughly $13–15 per active learner per month at this usage, and about $16–24 with language and voice ⚪. Competitor subscriptions are around $7–10 per month (ELSA Pro \~$75–90 a year, Praktika from \~$8 a month, per third-party reviews ✅). A public product therefore needs cheaper conversation recognition, shorter sessions, or a higher price. This is a business risk, not an obstacle to the personal version.

---

## 21. Risks, limitations & alternatives

| Risk | Impact | Mitigation |
| --- | --- | --- |
| PA engine mis-scores Indian-accented speech (calibrated to native norms ⚪) | Discouragement, wrong drills | Week-0 calibration vs teacher; show ‘sounds to practise’ not grades; thresholds + repeat observations |
| Telugu LLM output awkward/wrong | Loss of trust | Pre-authored core; native review; feedback button; label machine text |
| Latency >5s | She stops using it | Sentence-level TTS streaming, thinking animation, measure per release |
| Vendor price/terms change (pricing pages already show scheduled increases ✅) | Cost surprise | Adapters, budget alarms, monthly cost review |
| iOS/Android PWA audio quirks | Core feature broken | Test early; Capacitor wrapper as fallback ⚪ |
| Memory errors (tutor ‘remembers’ wrong) | Creepy/wrong | Visible, editable memory; confidence scores; never state facts below threshold |
| Free-tier data used for training ✅ | Privacy breach | Paid tier for real data |
| Over-scoping | Never ships | MVP boundary above; one phase at a time |
| Fatigue/engagement drop | Failure of the goal | Weekly rhythm, variety, 10–15 min sessions, humans in the loop (you) |

**Alternatives considered:** FastAPI instead of Django (leaner for async/streaming, but you’d rebuild admin/auth; revisit if streaming becomes core) · Gemini Live as the primary engine (lower latency, but time-limited sessions, no structured output, unverified error capture) · self-hosted GOP/wav2vec2 pipeline (free, but needs labelled data and ML effort) · Supabase/Neon managed Postgres (reasonable, free-tier terms unverified) · human tutor check-ins as a premium layer later.

**Open questions for you to decide:** her actual phone model/OS; tutor name & voice preference; whether a Telugu-English teacher can review content; your budget ceiling; whether she is comfortable with recordings of her voice being sent to cloud vendors.

## 22. Final architecture decisions (revision 2)

‘Decided’ means implement as written. ‘Open’ means a Week-0 spike decides it; Codex must not choose silently.

| ID | Decision | Status | Evidence or next step |
| --- | --- | --- | --- |
| D1 | Product name My English Companion; adult learners, Telugu speakers first; no mascots or childish rewards | Decided | — |
| D2 | Guided journey with a daily four-step plan; conversation is one step, not the home screen | Decided | §16 |
| D3 | Turn-based tap-to-talk voice; streaming Free Talk only after v1.0 | Decided | Gemini Live limits ✅ (§7) |
| D4 | Azure AI Speech for recognition and pronunciation assessment, behind replaceable adapters | Decided, provisional | Confirm terms in S5 |
| D5 | Drill locale: en-US, en-IN or hybrid | **Open** | S2 protocol (§8) |
| D6 | Conversation turns are not pronunciation-scored by default; her corrected sentences become scripted drills | Decided | Unscripted en-IN unproven 🟡 |
| D7 | Feedback policy: allow-list, ≥ 3 observations over ≥ 2 days, max two sounds, no numeric score, ‘sounded fine’ button | Decided | §8 |
| D8 | Gemini-class LLM behind an adapter; paid non-training tier for real data; model name pinned at build time | Decided | Pricing page volatile ✅ |
| D9 | Telugu content in tiers; only approved Tier A renders; generated Telugu labelled and feedback-tracked | Decided | §10 |
| D10 | Telugu audio off by default; voice chosen by listening test | **Open** | S3 |
| D11 | Spoken Telugu input | **Open** (typed by default) | Accuracy untested 🟡 |
| D12 | Background jobs in PostgreSQL with row locking, leases, retries and dedupe keys; no Celery or Redis | Decided | §6A; S6 kill test |
| D13 | One VPS with Docker Compose, static PWA on a CDN | Decided, provisional | Region and price unverified ⚪ |
| D14 | Revision: fixed intervals in v0.9, FSRS in v1.0 | Decided | §11 |
| D15 | Recognition by milestones, phrasebook and weekly ring. The `xp_event`, `badge_award` and `mission` tables in §12 are **replaced** by an internal `activity_event` log and `milestone` | Decided | §11, §12 |
| D16 | Every dashboard and report figure is a SQL aggregate; reports are templated | Decided | §11, §16 |
| D17 | No audio stored by default; Voice Diary is opt-in and after v1.0 | Decided | §14 |
| D18 | Picture-based speaking and interactive storytelling come after v1.0 | Decided | §4 |

## 23. Explicit MVP scope

**v0.9 — released to her after Phase 4. In scope:**

- Installable PWA with four tabs and the Today screen showing a rule-based four-step plan, plus the ‘Quick 5 minutes’ variant.
- First run: consent, voice check, short placement conversation.
- Tap-to-talk conversation engine with 3 scenarios (market, meeting someone new, clinic) and ‘speak about your day’.
- Correction review: transcript, corrections, ‘say it again’ drills from her own sentences, fixed-interval revisit (1, 3, 7, 14 days).
- Telugu: \~40 approved Tier A explanations, approved interface strings, the three assistance settings.
- Sounds: listen and repeat with reference audio and feedback within what S2 proved; focus sounds; ‘sounded fine’ button.
- ‘What I remember’ page, export and delete.
- Weekly report v0 (templated) and five milestones.
- Worker with admin queue view; security baseline; per-user spend caps.

**v1.0 adds (Phases 5–6):** bridge tool (Telugu to English), guided speaking challenges, spontaneous questions, vocabulary in context, Tier A to \~150 items, English-only trials, FSRS revision, phrasebook, full progress dashboard and report.

**Out of scope until after v1.0:** picture-based speaking, interactive storytelling, streaming Free Talk, voice diary, dynamic scenario generator, multi-learner accounts, payments, native apps.

**v0.9 release gates:** first spoken turn ≤ 90 s on first run (observed); perceived latency p50 ≤ 4 s and p90 ≤ 7 s on her network; S2 complete with a recorded decision or the fallback chosen; Tier A set approved by a native reviewer; worker kill test passed; no raw audio persisted (verified); monthly cost report within the agreed budget.

**Evidence the product works** is behaviour, not features: if she practises fewer than 4 days in the first two weeks, pause new features and run a qualitative review with her before building more.

---

## 24. Sources consulted

- Azure Speech pronunciation assessment (how-to): https://learn.microsoft.com/en-ca/azure/ai-services/speech-service/how-to-pronunciation-assessment
- Azure Speech pronunciation assessment tool/scores: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool
- Microsoft Transparency Note, pronunciation assessment: https://docs.microsoft.com/en-us/legal/cognitive-services/speech-service/pronunciation-assessment/transparency-note-pronunciation-assessment
- Azure GA announcement (languages, phoneme scoring): https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/speech-pronunciation-assessment-is-generally-available/3740894
- Azure Speech pricing page: https://azure.microsoft.com/en-in/pricing/details/cognitive-services/speech-services/
- Community Q&A on PA pricing (unofficial): https://learn.microsoft.com/en-us/answers/questions/5608069/pricing-and-usage-of-pronunciation-assessment-feat
- Gemini Live API limits and languages (Firebase docs): https://firebase.google.com/docs/ai-logic/live-api/limits-and-specs
- Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing
- Indic Parler-TTS: https://huggingface.co/ai4bharat/indic-parler-tts
- Wav2vec2 MDD and intelligibility (arXiv): https://arxiv.org/pdf/2203.15937v2 · Interspeech 2023 GOPT paper: https://par.nsf.gov/servlets/purl/10477829 · Segmentation-free GOP: https://arxiv.org/pdf/2507.16838v3
- Competitor summaries (third-party): https://dupple.com/learn/best-ai-language-learning-tools · https://speakshark.com/blog/praktika-vs-speak-app-2026 · https://www.getpronounce.com/blog/speaking-with-ai-best-apps-for-english-speaking-practice · https://www.trancy.org/blog/ai-pronunciation-scoring-compared-trancy-vs-speak-vs-elsa-in-2026-35b9d2252005816bb5bdd205875c930f
- Added in revision 2 — Azure pronunciation assessment, locale and feature limits: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment · feature table incl. phoneme names and spoken phoneme: https://docs.azure.cn/en-us/ai-services/speech-service/how-to-pronunciation-assessment
- Supported assessment locales (33): https://github.com/MicrosoftDocs/azure-ai-docs/blob/main/articles/ai-services/speech-service/includes/language-support/pronunciation-assessment.md · language-learning feature en-US only: https://github.com/MicrosoftDocs/azure-ai-docs/blob/main/articles/ai-services/speech-service/language-learning-with-pronunciation-assessment.md
- Speech language and voice support (en-IN recognition and voices): https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support · https://docs.azure.cn/en-us/ai-services/speech-service/language-support
- Unofficial Microsoft Q&A on en-IN returning blank phoneme output: https://learn.microsoft.com/en-us/answers/questions/2242726/pronunciation-assessment-not-working-for-languages
- Azure Speech pricing and free tier (secondary sources, not the official price page): https://blocksentient.com/review/microsoft-azure-speech-service/ · https://pyai.com/blog/azure-speech-pricing · https://knowara.com/ai-tools/voice/microsoft-azure-ai-speech/ · https://apio.sh/apis/azure-speech-to-text

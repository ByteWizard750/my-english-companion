# Phase 3 · Maya practice

## Decision for independent review

The authenticated development build completed a live English and Telugu voice exchange, displayed a generated grammar board, resumed the same authored activity and conducted a shopping role-play. The speech input was a generated WAV played through Chrome's simulated microphone. The Django calls used real provider endpoints. **This is a synthetic development pilot. Personal learner access and production release remain disabled.**

[Watch the recorded lesson with sound](phase3-final/lesson.mp4) · [Transcript](phase3-final/confirm.png) · [Board](phase3-final/grammar.png) · [Question form](phase3-final/question.png) · [Telugu](phase3-final/telugu.png) · [Return](phase3-final/returned.png) · [Shopping](phase3-final/shop.png) · [Review](phase3-final/review.png)

The video includes test onboarding and speech playback. It captures only Maya's audio, with an initial silent section. The whole-page screenshots can show the fixed navigation across the page. Videos remain local and ignored. No real learner data was used.

## Behaviour and boundaries

* A signed-in, explicitly designated lab account can ask for additional teaching from all 26 available v4 lessons, including questions outside the lesson. The account can start ten kinds of role-play, change correction timing and request a review. Existing authored classes remain available. In the recorded lesson a learner asked why “I went” replaces “I goed”, explored the question form, asked in Telugu about “did” and returned to the original notice step.
* The server looks up the v4 objective, unit, level, note example and rule. It includes the stage, independent attempts, up to three missed prompts, counts for completion and due work, placement recommendation, goals, experience and language setting. Names, contact information, free-form interests and saved note collections are excluded. Direct identifiers are unnecessary. The language mode guides generated explanations. Telugu remains unreviewed.
* The browser keeps at most four recent user and tutor pairs in memory for follow-ups. Scene changes, leaving practice and navigation clear them. Reviews cover recent turns only. A first run confused the introductory lesson with the shopping scene. Role-play now omits lesson examples, and review receives learner lines without assistant text. Reviews must cite a substring of an actual submitted learner line. False attribution of a tutor line is tested. This cannot guarantee every model interpretation. Conversation feedback is provisional and never saved as fact.
* The schema accepts only fixed fields and eight board categories. Strings, lengths, required examples, form pairs, highlighted substrings and quotations are checked. React renders text. No model-provided navigation, markup, scores, tool execution or progression calls. Rule, example, hint, word and correction cards share a layout. Sentence forms can be toggled. The timeline is a basic reference. Follow-up answers are conversational. Notebook links and resume controls are local. No automatic lesson credit. The director retains deterministic answer checks, bookmarks and spaced revision.
* The map still contains 24 units and 157 lesson rows. Four units have playable drafts. The original eight classes stay separate. The supplied [v4 document](EDUCATION_V4.md) ends at section 8. No additional units were invented.

## Provider evidence

The [synthetic probe](../benchmarks/phase3.py) reuses the earlier timing harness. The free Google project and Sarvam free plan with 100 credits displayed before testing were used. No top-up, paid subscription or billing activation. The precise closing credit balance was not measured. Quotas change by account. Check [Google limits](https://ai.google.dev/gemini-api/docs/rate-limits) and the [Sarvam dashboard](https://dashboard.sarvam.ai/) before another live run.

| Capability | Decision and evidence |
|---|---|
| Tutor and Telugu | Gemini 3.1 Flash-Lite via [structured output](https://ai.google.dev/gemini-api/docs/structured-output). Three initial synthetic probes returned valid boards in 3.05, 1.39 and 1.40 seconds. They explained irregular past tense, third-person agreement in a mixed prompt and both readings of “I saw her duck”. Small qualitative sample, no blind rubric or native review. |
| Recognition | Sarvam [Saaras v4](https://docs.sarvam.ai/api-reference/speech-to-text/transcribe), verbatim or codemix. Six synthetic round trips gave recognition times 357, 437, 447, 460, 401 and 664 ms. Median 442 ms. No robust tail estimate. Both English trials changed “goed” to “got” or “go”. The Telugu samples retained their words. One mixed sample kept the code switch. The other produced an unwanted translation and trailing text. Synthesis and recognition errors cannot be separated from these round trips. |
| Alternative recognition | [Gemini audio](https://ai.google.dev/gemini-api/docs/audio) preserved “goed” in both synthetic voices, taking 2.26 and 1.74 seconds. The second voice's Telugu transcription had a spelling difference at 3.23 seconds and mixed input had extraneous text at 4.35 seconds. This is a reason to compare further on controlled material. No accent generalisation. Use MAYA_RECOGNIZER=gemini explicitly for a synthetic experiment. No automatic routing. |
| Voice | Sarvam [Bulbul v3](https://docs.sarvam.ai/api-reference/text-to-speech/convert) with Priya for English and Telugu. Priya synthesis took 1002, 1004 and 1232 ms on short prompts. Ritu took 1026, 1304 and 5123 ms. Priya had more consistent timings and the cleaner mixed round trip. Voice warmth, prosody and Telugu naturalness need human review. Playback uses separate English and Telugu controls. Mixed voice reliability is unproven. |
| OpenAI | Previous authenticated model listing succeeded. The account requested credits, so no paid inference or audio test was attempted. A restricted alternative Chat Completions adapter supports structured replies with storage disabled. No quality ranking, proven quota or automatic fallback. Check [pricing](https://developers.openai.com/api/docs/pricing) before enabling. Replace the expiring OPENAI_API_KEY in the ignored environment and reload the backend. No source change. |
| Pronunciation | No Azure subscription was available. Reference listening, sound discrimination, rehearsal and text-based guidance remain. Acoustic assessment requires a validated specialist, appropriate subscription, explicit consent, device samples and independent calibration in Phase 4. Recognition does not measure pronunciation. |

## Transport, storage and cost

The [Django endpoint](../backend/learners/maya/api.py) accepts authenticated CSRF-protected POST /api/v1/maya with a UUID, synthetic flag, operation and data. Only config.settings with an explicit matching user and completed setup can call it. Production and ordinary accounts fail closed. The server selects credentials, models and endpoints. The client cannot select a provider. Adapter settings include MAYA_TUTOR, MAYA_GEMINI_MODEL, MAYA_OPENAI_MODEL, MAYA_RECOGNIZER, MAYA_SPEECH, MAYA_STT_MODEL, MAYA_TTS_MODEL and MAYA_VOICE. Keep production keys out of builds and test environments.

The browser requests the microphone only on tap, tries WebM/Opus, MP4 or Ogg where supported, stops at 19 seconds and releases tracks. It decodes locally and sends base64 mono 16 kHz PCM WAV. Django limits request size, checks format, length, duration and energy, then rebuilds the header. Short or quiet clips are rejected. Background noise can still produce wrong transcripts. Every transcript requires confirmation. The model sees the edited input. The browser cancels stale requests and stops playback. A submitted upstream request can still finish. One connection retry is allowed before sending data. No automatic replay after transmission. Text and authored practice remain available on failure.

Migration 0005 adds MayaUsage only. A learner lock protects duplicate detection and rolling limits of 15 operations per minute and 40 per day. Recognition, tutor and synthesis each count separately. Failed attempts count. Rows contain operation, model, duration, units, status, owner, time and UUID. No payloads, raw audio or generated feedback. The per-call estimate returns no price for unknown models. This is not a billing guarantee. Speech is requested on demand. Replay uses the in-memory clip. Private API responses use no-store and remain outside the service worker. Browser audio bytes are released when the view is discarded. There is no provider-side deletion guarantee.

[Google unpaid terms](https://ai.google.dev/gemini-api/terms) permit use of submitted material for improvement. [Sarvam settings](https://docs.sarvam.ai/api/platform/faq) include configurable training and retention. Workspace protections were not certified. [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data) distinguish model training from abuse-monitoring retention. The development allowlist and warning cannot detect arbitrary personal details. Do not enable a personal account. Replace the earlier chat-exposed OpenAI and separate Voice Agents credentials before broader use. Neither is required for the selected path.

### Thirty-day planning estimate

One exchange per minute, 12 seconds of learner audio, 160 generated characters, 800 input and 220 output tokens per exchange. [Google list prices](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-flash-lite) of $0.25 and $1.50 per million respectively, plus [Sarvam](https://www.sarvam.ai/api-pricing) at ₹0.49 per minute and ₹3 per thousand characters. Figures exclude free allowances, tax, FX, retries and hosting. Currency columns are additive.

| Daily study | Monthly tutor | Monthly recognition | Monthly voice |
|---|---:|---:|---:|
| 10 minutes | $0.159 | ₹29.40 | ₹144 |
| 20 minutes | $0.318 | ₹58.80 | ₹288 |
| 30 minutes | $0.477 | ₹88.20 | ₹432 |

The pilot cap permits 13 full three-call exchanges daily before other usage. The longer scenarios are projections only.

## Measurements and verification

[Short video](phase3-final/Maya-demo.mp4) starts after most of onboarding. English audio starts about 13 seconds in. The H.264 video lasts 41.52 seconds and contains an AAC track. Playwright recorded the viewport. A test-only Web Audio tap captured playback, then FFmpeg aligned it by wall clock. No microphone track was added. The first harness discarded its audio on navigation. The corrected harness finalises audio before leaving the classroom. No manual human listening panel or frame-accurate audio alignment test was performed.

The final signed-in browser run used the built UI with a real Django live test server and isolated PostgreSQL. From Stop to receipt of the transcription response was 878 ms. Sending the corrected question to receiving the generated reply took 1,289 ms. English synthesis returned in 2,903 ms and playback began 2,974 ms after the voice button click. Stop to playback was 7,298 ms including scripted editing, capture and confirmation. This is a single observation. Real user reading time will vary. The Telugu follow-up took 4,078 ms and Telugu synthesis 3,033 ms. The two shopping turns took 1,756 and 1,883 ms. Review took 1,398 ms. Median of the five tutor response times was 1,756 ms. Too few samples for a tail claim. Future work should prioritise time to first audio. Streaming has not been established as worth the privacy, cancellation and buffering complexity.

The original WebGL relief rig now makes short irregular gaze changes, steadier eye contact when listening, state-dependent nods and faster jaw opening than release. Audio events drive the pose and caption emphasis. Recorded jaw amplitude range was 0.88. A paused draw timestamp remained fixed. Captions track the active utterance, not each word. No viseme timing, generated human video or precise articulation. See [prior rig alternatives](ACADEMY_TRANSFORMATION_REPORT.md) and [TalkingHead](https://github.com/met4citizen/TalkingHead). A licensed full rig and validated timings are still missing. Desktop Chrome at 390 × 844 measured first mesh at 923 ms, throttled mesh at 2,197 ms, 30.1 mesh draws per second and 60.0 browser callbacks per second over 4.5 seconds. Reduced motion fallback passed. Physical Android, mobile Chrome audio focus, hardware keyboards, background recording behaviour, noise, battery and low-memory GPUs remain unverified.

| Check | Outcome |
|---|---|
| Final local Django | 25 ordinary tests passed. Three explicitly gated browser tests skipped in that command. Check, migration application and schema drift checks passed. |
| Authenticated regressions | Separate run with Chrome completed both older journeys including all of unit 1.1, session expiry, isolation, bookmarks and revision. 25 passed, one gated live test skipped in that run. |
| Final synthetic suite | Seven targeted backend tests and one real live Chrome test passed together. Includes invalid actions, unsupported content, owner checks, CSRF, duplicates, limits, provider errors, quote integrity and explicit recognition routing. Faults and alternative routing use test doubles. |
| Frontend | 36 passed. Simulated microphone denial, cancellation and disabled access included. Six offline benchmark harness tests passed. Lint, formatting, TypeScript, Vite build and manifest/worker checks passed. 22 entries, about 1,244 KiB precached. |
| Accessibility | 16 live, 31 academy, 17 account and 24 preview axe scans reported no violations. Includes [small](phase3-final/small.png), [wide](phase3-final/wide.png) and [denial](phase3-final/denied.png) states. Keyboard, reduced motion, offline shell and audio fallback scripts passed. Automated scans do not establish complete WCAG compliance. |
| Dependencies and secrets | Initial high-severity parse5 issue in test tooling resolved by updating jsdom to 28.1.0. npm audit clean. pip-audit reported no known issues on the pinned requirements using no-deps. Scan of 1,256 files including source candidates, built assets, captures and local QA logs found no configured secret values or matching common key patterns. Pattern scans cannot prove absence everywhere. |

## Reproduction and Git

Use [README setup](../README.md) with Python 3.13, Docker Compose and Node 22.24.0. The synthetic-only development account is deliberately opt-in. Authenticated personal accounts continue to use the existing academy. Do not put real details or recordings into the lab.

For an automated demo use Chrome and FFmpeg, a built frontend and disposable PostgreSQL test privileges. Only run after verifying the project is still unbilled and sufficient free speech credits remain. The first probe makes three paired synthetic speech requests and saves only its generated first fixture to a fresh temporary directory.

```sh
docker compose up -d --wait
.venv/bin/python backend/manage.py migrate
(cd frontend && npm run build)
export MAYA_FIXTURE="$(mktemp -d)/question.wav"
PYTHONPATH=backend MAYA_SYNTHETIC_PROBE=yes PROBE=speech .venv/bin/python benchmarks/phase3.py
(cd backend && MEC_BROWSER=1 MAYA_LIVE_TEST=synthetic MAYA_EVIDENCE="$(mktemp -d)" ../.venv/bin/python manage.py test learners.test_live_maya)
```

Set MAYA_EVIDENCE to an explicit directory to retain new evidence at a known path. Use PROBE=gemini separately for the three text cases. MAYA_COMPARE_GEMINI=yes adds a second recognizer to the synthetic speech probe. Do not use a personal recording. The generated voice is a test source, not an assessment reference.

Local pre-change checkpoint **20b9b77** is on **codex/academy-before-phase3**. It preserves the application, migrations, documentation and required public assets. Local captures and duplicate files with a “ 2” suffix were excluded and preserved on disk. The working branch remains **feature/phase-2-personalised-learning** at **cd1b654**. Phase 3 edits remain unstaged. No push, merge, release or deployment. Use a separate worktree at the checkpoint for recovery. Preserve database backups separately. No approval to enable personal data, paid usage or Phase 4 is implied.

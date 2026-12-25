# Phase 4 · Pronunciation Studio (Implementation Report)

## Decision for independent review

**Phase 4 is NOT yet complete.** Core offline/local Pronunciation Studio capabilities, the capability-gated live Azure REST adapter (`AzureSpeech`), a descriptive client-side pitch-contour visualizer, duplicate-file cleanup, and full regression checks have been implemented and verified. Live scored pronunciation assessment, human calibration, provider key rotation, and physical Android validation remain blocked on external user actions listed below.

Local checkpoint `checkpoint/phase4-v1` preserves `36b7155` (alongside `codex/academy-before-phase3` at `20b9b77` and `codex/phase3-before-phase4` at `4ad5ba1`). **No new commits or pushes were made after `36b7155`.**

## Actual code implemented this turn

1. **Live Azure AI Speech REST adapter** ([azure.py](../backend/learners/maya/azure.py)):
   * Added `AzureSpeech(locale, version)` supporting `en-IN`, `en-GB`, and `en-US` short-audio REST calls (`≤ 30 s`, 16 kHz mono PCM WAV).
   * Reads `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` from environment only; **fails closed** with `Unavailable(503)` when unconfigured or malformed. Never fabricates metrics.
   * Sets `EnableProsodyAssessment: True` **only** for `en-US`, and routes all responses through `AzureScripted.normalize()` so phoneme names and prosody are stripped for `en-IN`/`en-GB`.
   * Added mocked contract tests `test_azure_live_adapter_fails_closed_and_gates_locales` in [test_sounds.py](../backend/learners/test_sounds.py).
2. **Descriptive pitch-contour visualisation** ([pitch.ts](../frontend/src/pitch.ts), [pitch.test.ts](../frontend/src/pitch.test.ts), [SoundStudio.tsx](../frontend/src/SoundStudio.tsx), [sounds.css](../frontend/src/sounds.css)):
   * Computes autocorrelation-based F0 estimates locally in browser memory from the recorded 16 kHz mono PCM WAV (75–380 Hz range, silence-gated).
   * Renders an accessible SVG contour inside `Recorder` clearly labelled: *"Descriptive pitch contour (rise and fall only) — not a pronunciation score."*
   * Cleared automatically when deleting, retrying, cancelling, or leaving the page. No audio leaves the browser.
3. **Voice-first Maya classroom improvements** ([LiveMaya.tsx](../frontend/src/LiveMaya.tsx)):
   * Automatic spoken response in voice mode now speaks both `say` and `followUp` together when within the 360-character backend limit (falling back to `say` if longer).
   * While Maya is speaking (`phase === "Speaking"`), the microphone button relabels to **"Interrupt & speak"** so learners can stop playback and start recording in one tap.
4. **Repository & environment maintenance:**
   * Removed **206 byte-identical `* 2.*` duplicate files** (untracked local Finder/iCloud copies across `docs/`, `benchmarks/`, and `frontend/` — earlier quick count of 57 excluded PNG/nested duplicates). Verified **zero tracked files deleted** (`git diff --stat --diff-filter=D` is empty; all **356** tracked files intact).
   * Preserved **14 differing `* 2.*` files** (all older Phase 1 snapshots from `2026-12-20 19:46–19:54` superseded by current files) pending explicit review/confirmation.
   * Added root [.nvmrc](../.nvmrc) pinned to `22.24.0` and updated [AGENTS.md](../AGENTS.md). Global Node (`v22.12.0` at `/usr/local/bin/node`) was left untouched.

## Existing Phase 4 foundation preserved (from `36b7155`)

* **20-topic Sound Studio** (`SoundStudio.tsx`, `soundCourse.ts`, `sounds.css`): SVG articulation/stress diagrams (`air`, `lip`, `stress`), Telugu hints, shadowing passage audio, deterministic two-option listening/concept checks, and local-only WAV self-rehearsal recorder.
* **Owner-scoped backend** (`sounds.py`, `0006_usage_provider.py`): `POST /api/v1/sounds` (`studio1`), `salted_hmac` deterministic target selection, spaced revision intervals (`1, 3, 7, 14` days), and `MayaUsage` rolling provider caps (`MAYA_DEV_MINUTE=15`, `MAYA_DEV_DAY=40`, `MAYA_DEV_MONTH=1200`, `MAYA_DEV_OPENAI_MONTH=0`, `MAYA_DEV_SARVAM_PAISE=5000`).
* **Offline assessment boundary** (`assessment.py`) and **paired synthetic transcription probe** (`benchmarks/phase4.py`, `benchmarks/annotated.py`).

## Verification results

| Check | Result |
|---|---|
| `manage.py check` & `makemigrations --check --dry-run` | Passed (0 issues, no pending migrations) |
| `manage.py test` | **34 found: 31 passed, 3 skipped** (gated browser/live tests) |
| `MEC_BROWSER=1 manage.py test learners.test_browser` | **2 passed** (`test_academy`: 31 axe scans, 0 issues, 0 errors; `test_accounts`: 17 axe scans, 0 issues, 0 errors) |
| Frontend `npm run lint` (ESLint + Prettier) | Passed |
| Frontend `npm test` (Vitest) | **8 files, 39 tests passed** (includes `pitch.test.ts` + `studio.test.tsx`) |
| Frontend `npm run build` (`tsc`, Vite, `check-pwa.mjs`) | Passed (22 precache entries, `1269.04 KiB`) |
| Frontend `npm audit` | **0 vulnerabilities** |
| Backend `pip-audit -r backend/requirements.txt --no-deps` | **No known vulnerabilities found** (installed in `.venv`) |
| Benchmarks `python -m unittest discover -s benchmarks` | **6 tests passed** |
| Secret scan | **182 text files scanned, 0 hits** |

### Skipped / unavailable checks
* `learners.test_live_maya` (`MAYA_LIVE_TEST=synthetic`) — skipped until remaining Sarvam/Gemini free quotas are verified in official dashboards.
* `benchmarks/phase4.py` live probe — skipped until remaining free Sarvam/Gemini credits are verified.
* Azure browser sign-up & provider dashboard checks — `chrome_devtools` MCP server is unavailable in this browser subagent session (no browser tools registered).

## Provider & pronunciation assessment status

Azure for Students registration failed due to Microsoft account validation restrictions. **Azure is no longer a Phase 4 dependency**; `AzureSpeech` / `AzureScripted` are retained strictly as optional future adapters.

| Provider | Access / Trial | Pricing & Commitment | Indian English & Capabilities | Privacy / Latency | Decision |
|---|---|---|---|---|---|
| **Speechace API** | **Self-serve 14-day free trial** (cancel before charge) | Month-to-month, **no annual contract**. Basic ~$40/mo (5k × 15 s reqs, ~$0.008/req). | `en-us` / `en-gb` anchors (no dedicated `en-in`); word, syllable, phoneme & fluency scores. | **AP South Mumbai (`api5.speechace.com`)**; no voiceprinting; minimal PII terms. | **Primary commercial candidate** (`speechace.py` implemented) |
| **SpeechSuper API** | Free trial key on request (~1 business day) | Pay-As-You-Go, **$20/mo min** ($0.004/word, $0.006/sentence, $0.008/para). | Word, phoneme, stress, rhythm, intonation, fluency; scripted & unscripted. | Requires sales/portal trial key; verify data residency before personal use. | **Budget runner-up** |
| **ELSA Speak API** | Sales inquiry / custom sandbox | Custom B2B quotes & negotiated MRR/annual commitments. | Trained on diverse non-native accents; scripted & unscripted phoneme scores. | Contract-negotiated; no self-serve trial. | **Deferred** (custom contract friction) |
| **Local Wav2Vec2 + GOP** (`local_gop.py`, `colab_gop_eval.ipynb`) | Open source, free | $0 recurring (self-hosted or Colab free tier). | **Genuine CTC Viterbi forced alignment** (`ctc_forced_align`) against expected `espeak-ng` reference phonemes (verified on mismatch test where predicted argmax disagrees). Fails closed when ML deps absent. Colab notebook is zero-config (`Runtime → Run all`) with synthetic fixtures, `en-in` voice check, noise, PER, latency, peak RAM, and INT8 CPU quantization. | Best privacy (zero external audio upload). Uncalibrated GOP values are relative signals only; human calibration on Indian English still required. | **Implemented prototype (ready for Colab execution)** |
| **Azure AI Speech** | Blocked (Students validation failed) | F0: 5 hrs/mo free (concurrency 1); S0 ~$1/hr+. | `en-US` full output; `en-IN` phoneme/prosody parity unproven. | Retained as optional adapter only. | **Optional future provider** |

**Recommendation:** Use `Speechace` via `MAYA_ASSESSMENT_PROVIDER=speechace` once a 14-day trial key is approved for evaluation on synthetic/licensed speech, keeping `get_assessment_adapter()` strictly fail-closed (`None` when unconfigured) so no scores are ever fabricated.

## Remaining blockers requiring user action

1. **Azure Speech registration & credentials:** Complete Azure for Students / F0 Speech sign-in and provide `AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` in the local `.env` (never paste keys in chat).
2. **Credential rotation:** Rotate the previously exposed OpenAI and Sarvam Voice Agents keys noted in [PHASE_3_REPORT.md](PHASE_3_REPORT.md) via their official dashboards.
3. **Human calibration & real device testing:** Week-0 recordings (learner + fluent Indian-English control + teacher ratings) and physical Android PWA testing require explicit consent and hardware access.
4. **Live synthetic transcription benchmark:** Confirm remaining Sarvam/Gemini free allowances before running `benchmarks/phase4.py` for WER/CER/error-preservation measurements.
5. **14 differing `" 2"` duplicate files:** Preserved on disk (`frontend/e2e/{interaction,perf,review} 2.mjs`, `frontend/src/{App,Board,Lesson,Maya,Pages,Session,preview,ui} 2.tsx`, `frontend/src/academy 2.css`, `frontend/src/{course,director} 2.ts`) pending approval to delete.
6. **Node runtime mismatch:** Local Node is `v22.12.0` (`.nvmrc` pinned to `22.24.0`, `package.json` requires `^22.13.0`). Install/upgrade to Node 22.24.0 if strict engine matching is desired.
7. **Curriculum v4 truncation:** [EDUCATION_V4.md](EDUCATION_V4.md) ends at §8 (missing §§9–18).

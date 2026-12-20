# Phase 0.5 · Consolidated recommendation

20 December 2026 · Independently reviewed and conditionally approved for v0.2.0. Live model access, region, prices, privacy and terms, human-reviewed bilingual quality, pronunciation validity and physical Android verification remain pending. The approved [research](PHASE_0_5A_REPORT.md) remains the evidence archive. This report supersedes its subphase sequence and queue. No provider calls, learner recordings, paid services or production changes. The application can enter independent Phase 1 design review without enabling AI features.

## What ran locally
|Test and configuration|Observed result|Limit|
|---|---|---|
|Chrome 159.0.8154.108 desktop macOS headless, 09:10 UTC, localhost, muted fake mic, 850 ms capture per supported format|Secure context true. Simulated denial returned NotAllowedError. Grant worked. WebM/Opus 6,842 bytes, 0.840 s decoded. MP4/AAC 6,948 bytes, 0.832 s. Both Web Audio playback events ended, track ended and context closed. Ogg/Opus recording unsupported.|No physical mic, audible listening, network delivery or Android evidence.|
|Local eSpeak NG 1.52.0 via espeakng-loader 0.2.4, en and te, defaults, mono 22,050 Hz 16-bit PCM, noise seed 42|Six clean and six noisy recognition fixtures plus five listening clips passed PCM write/read equality. Final single-pass synthesis times in ms by case: err 1.52, pause 0.87, te 1.65, mix 1.21, repeat 1.41, clear 1.59. English listen 0.57/1.71, Telugu listen 0.52/1.74/1.02.|Excludes file writes, offline generation only. No evidence of native pronunciation or code-switch quality.|
|macOS 14.6.1 say, installed Rishi en_IN, default speed, pause script|Initial sandboxed export was empty. Local retry produced a 2.020 s 22,050 Hz PCM AIFF verified with ffprobe. OS voice revision not exposed.|Local plumbing only, excluded from quality results and external use.|
|Python offline scorer and [shared cases](../../benchmarks/cases.json)|Six unit tests passed. 14 tutor situations, six speech scripts, seven drill targets and five listening lines. [Reproduction and rubric](../VALIDATION_PLAN.md).|Test doubles establish calculations only. Draft bilingual references have no independent human sign-off.|

No measured provider WER, CER, correction validity, pronunciation scores, service latency, listener preference or incurred cloud cost. No human-annotated Indian English material with confirmed external processing permission available in the project. The scripts use original non-personal prompts. Human reference transcripts and alignment are prerequisites for real claims.

## Provisional stack
Every commercial selection below is a documented candidate pending endpoint, tenant, region, privacy, quality and price validation. No model has a measured lead. [Provider matrix](PROVIDER_CAPABILITY_MATRIX.md) · [Locale matrix](PRONUNCIATION_CAPABILITY_MATRIX.md) · [Privacy evidence](PROVIDER_PRIVACY_MATRIX.md)

|Component|First configuration to try|Reason and gate|
|---|---|---|
|Tutor|OpenAI gpt-5-mini, Chat Completions|Documented structured output. Use one model for dialogue, correction and contextual Telugu. Compare Gemini gemini-3.8-flash and stronger-tier [Claude Sonnet 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) claude-sonnet-5-5 in place of Haiku. Retain stronger model if blind review shows materially fewer teaching errors or better Telugu at acceptable latency and cost.|
|English recognition|Azure Speech en-IN detailed lexical|Inspect lexical versus display forms. Compare Google V2 chirp_3 and Sarvam saaras:v4 verbatim. No fourth engine unless these fail to preserve learner errors.|
|Telugu recognition|Sarvam saaras:v4 te-IN|Compare verbatim with codemix on identical clips. Check fillers, English words and regional variation against Google chirp_3. Azure te-IN is a reserve if existing account coverage helps. Typed Telugu fallback.|
|Pronunciation|Azure Speech scripted drills only|Test en-IN for usable fields, en-US for named phones and prosody, en-GB for accent sensitivity. No transfer of US-only features. No automatic learner scores.|
|English synthesis|Azure en-IN-ArjunNeural|Compare repeat clarity against Google en-IN-Standard-A. Hold ElevenLabs until a suitable voice and commercial permissions are verified.|
|Telugu synthesis|Azure te-IN-ShrutiNeural|Locale-specific baseline. Compare Sarvam bulbul:v3 and Google te-IN-Chirp3-HD-Achernar for native clarity, mixed words and pace.|
|Translation and memory|Tutor plus reviewed Telugu material, editable learner-owned PostgreSQL records|No separate translator without bilingual reviewer evidence. Minimise context and keep identity separate.|
|Voice and mobile|Tap-to-talk PWA, React and Django|Explicit finish protects thinking pauses. Compare native voice and modular streaming only if useful response delay warrants it. Require original audio access, cancellation, interruption recovery and equal correction quality. No observed advantage yet. [Comparison](VOICE_ARCHITECTURE_COMPARISON.md).|

## Remaining validation
1. Before enabling any external run, verify exact version, endpoint and access in the intended region, permitted benchmarking and publication, spend limits, training settings, retention, deletion and processing rights for each input. No secrets in cases, reports or Git. Use only non-personal permitted material. None of the above account-level gates have been tested.
2. Blind bilingual reviewers should approve references before scoring. Use the same held-out clips per locale. Two listeners independently transcribe before viewing targets. Separate legitimate variation, changed meaning, omissions and unclear clips. Compare repeated flags against adjudicated labels. Report exclusions and field coverage. Withhold unsupported or biased dimensions. No scores from ASR confidence, alignment or LLMs. Speechace remains on hold for terms and retention. ELSA lacks sufficient clearance.
3. On the target Android handset compare installed and browser modes over HTTPS. Check consent and revocation, first/last sounds, formats, speaker/Bluetooth, slow replay, network loss and retry, locking and switching apps, turn delay, TalkBack and discard. [Device protocol](MOBILE_AUDIO_FEASIBILITY.md).

## One account and spending checklist
Proposed variable names for later server-side use only. Offline scripts require none. No assumption that consumer subscriptions fund API access. Start with the first three only after approval. All credits are conditional and excluded from sustainable budgets.

|Account and official setup|Variables|Free access|
|---|---|---|
|[OpenAI developer project](https://developers.openai.com/api/docs/quickstart)|OPENAI_API_KEY|No guaranteed credits assumed.|
|[Azure Speech resource](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/get-started-text-to-speech)|SPEECH_KEY, SPEECH_REGION|[F0](https://azure.microsoft.com/en-us/pricing/details/speech/) exists. Verify resource eligibility and meters.|
|[Sarvam](https://docs.sarvam.ai/api/getting-started/quickstart)|SARVAM_API_KEY|[₹100 verified signup offer](https://docs.sarvam.ai/api/getting-started/pricing). Confirm training off and retention before any submission.|
|[Google Cloud Speech and TTS](https://docs.cloud.google.com/speech-to-text/docs/libraries)|GOOGLE_CLOUD_PROJECT, GOOGLE_CLOUD_LOCATION, application default credentials (GOOGLE_APPLICATION_CREDENTIALS only if needed)|[Trial eligibility](https://cloud.google.com/free) and SKU quotas vary.|
|[Gemini Developer API](https://ai.google.dev/gemini-api/docs/api-key)|GEMINI_API_KEY|Model-specific free tier. Unpaid data use differs. Require cleared terms.|
|[Anthropic Console](https://platform.claude.com/docs/en/get-started)|ANTHROPIC_API_KEY|[No standard free API trial](https://platform.claude.com/docs/en/about-claude/pricing).|
|Optional [ElevenLabs](https://elevenlabs.io/docs/quickstart)|ELEVENLABS_API_KEY|[Limited free access](https://elevenlabs.io/docs/help-center/technical/how-much-does-it-cost-to-use-the-api). No commercial rights assumed.|

**Actual external spend $0.** Offline minimum $0. Illustrative first paid pass at published rates: 14 cases per tutor × 1,000 input and 150 output tokens at GPT $0.25/$2, Gemini $1.50/$7.50 regular and Sonnet $2/$10 per million ≈ $0.0935. Add five minutes Google STT ($0.08), five minutes Sarvam STT (₹2.45), five minutes Azure STT and five minutes per assessment locale at a hypothetical $1/h ($0.33), plus 1,000 Google Standard characters ($0.004). About $0.54 / ₹50 for this subset before other voices, retries, billing minimums, taxes or prepaid deposits. No guaranteed account funding minimum. Proposed all-in hard cap **$10 / about ₹923** for a first pilot, currently unauthorised. Skip services requiring larger deposits. No auto-recharge.

[Monthly model and dated sources](OPERATING_COST_ESTIMATES.md) use ₹92.33/USD on 11 December 2026. Reference pipeline estimates for 10/20/30 minutes daily are $2.92/$5.83/$8.75. For this provisional stack, assume 80% English and 20% Telugu of conversation input, Azure recognition and assessment at hypothetical $1/h, Sarvam ₹0.49/min, both Azure voices at hypothetical $16/M characters, and the same tutor workload. Monthly variable USD = minutes × (0.00045 + 0.32/60 + 0.08×0.49/92.33 + 0.10/60 + 300×16/1000000). Replace both Azure assumptions with a regional quote before deciding. No hosting, storage, network, taxes, add-ons or retry allowance included.

This stack scenario yields approximately **$3.80 / ₹351, $7.60 / ₹702 and $11.41 / ₹1,053** respectively. These are estimates, not measured charges.

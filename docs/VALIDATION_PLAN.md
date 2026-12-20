# Validation protocol — Phase 0.5 through Phase 9

First obtain approval for scope, consent and spending. No real recordings or external trials in Phase 0. Before trials freeze acceptance thresholds with the reviewer using §8 as proposals. Use the same inputs across candidates. Separate cold and warm calls, report count, failures, median and p95 elapsed time, versions, region, locale and metered units. Mark small samples exploratory.

## Adapter evaluation interface
One isolated runner per adapter, invoked with case ID, operation, locale, deadline, permitted region and cost ceiling. Restrict SDK imports to backend provider modules. Validate size, media type, duration, language and schema before sending. Remove identifiers. Return actual locale, capabilities per field, elapsed ms, billable units and verified cost/currency or unavailable. Never record payloads in logs.
- generate(redacted turns, context, schema) returns reply and validated fields.
- transcribe(audio, locale) returns verbatim text and optional timed words. Confidence is recognition-only.
- synthesize(text, voice, speed) returns audio stream and MIME type.
- assess(audio, reference, locale) returns word spans, phoneme names and scores, fluency, completeness and prosody independently. Each field is measured with source and scale or unavailable with reason (unsupported, absent, invalid). Never substitute zero, recognition confidence or model judgement.
- translate(text, source, target, register) returns target text marked for native review.
Map timeout, rate limit with retry-after, unsupported locale/feature, bad response and provider failure separately. Limit retries to transient idempotent calls within budget and deadline. Test missing fields, malformed data and throttling with test-only doubles.

## A. Pronunciation
Pilot corpus, neutral probes without assumptions about Telugu speakers:
- ship/sheep, fan/van, rice/rise, full/fool, coat/goat
- water, market, vegetables, appointment, school, tomorrow
- “Could you tell me when the bus leaves?” “I bought some rice at the market.” “Please call me after lunch.” “Can we move the appointment to Friday?”

After consent, record two readings each by learner and fluent Indian English control. Have two listeners blind to engine results transcribe and label intelligible variants, unclear words and meaning-changing contrasts. Adjudicate disagreements before scoring. Run identical clips twice through Azure en-IN and en-US scripted assessment. Tabulate field presence separately for word accuracy, phoneme scores, phoneme names, fluency, completeness and prosody. Compare word flags to human labels and repeat stability. Count false corrections per intelligible word, missed unclear words and control accent penalties. Report latency and cost per drill including add-ons. Suppress unreliable features. If neither locale passes, offer listen/repeat without scoring.

## B. Recognition
Record matching Indian English, Telugu (“బస్సు ఎప్పుడు వస్తుంది?”) and mixed (“రేపు meeting ఎప్పుడు?”) clips, including pauses, restarts and “She go yesterday”. Repeat quiet and with identical background noise. Two bilingual reviewers verify literal transcripts. Compare raw and NFC-normalised, punctuation-stripped, case-folded whitespace tokens. Keep errors and fillers. WER = total minimum word insertions + deletions + substitutions divided by total reference words. Report by condition with automatic rewrites, script changes and end-of-speech to final-text latency.

## C. Synthesis
Check available voices for both locales. Blind randomise identical prompts at 0.8× and 1×. Measure request to first audible sample on phone. Have learner rank Indian English naturalness, clarity and comfort and a native reviewer check Telugu names and numbers. Record unsupported speeds.

## D. Tutor
Replay ten fixed shopping and appointment dialogues three times including topic changes, incorrect tense, valid variants and recalled facts. Blind bilingual review for conversational ease, correction precision, Telugu clarity and context fidelity. Count unsupported claims per reply and schema-valid outputs per attempt. Compare response time and total token, audio and retry costs per equal-length session.

## E. Android Chrome
On target phone over HTTPS test browser and installed launch, manifest icons, updates and offline reload. Grant, deny and revoke mic access. Probe MediaRecorder.isTypeSupported for WebM/Opus and MP4 then record, stop tracks and play back each supported format. Interrupt upload, reconnect and retry with the same turn ID. Verify one turn, discard controls and no persistent audio. Test TalkBack, external keyboard, focus, zoom 200%, Telugu wrapping, reduced motion and contrast. Record OS and browser versions.

## F. Jobs
After approval compare §6A minimal PostgreSQL worker against PostgreSQL-backed Procrastinate or another candidate after checking current maintenance and compatibility. Replay duplicate IDs, competing claims, timeouts and poison jobs. Kill worker before and after commit. Verify recovery time, bounded retries and one durable effect. Compare idle load, deploy processes, migrations, observability, upkeep and failure recovery steps.

## G. Data gate
Before processing personal data capture dated official terms and pricing URLs per model, region and tier. Verify units, rounding, quotas, free-tier restrictions, training opt-out, audio processing and human review, subprocessors, retention including backups, deletion SLA and regional availability. Test deletion on synthetic data. Block unknown terms, require consent and spend limits. Default to memory-only audio discarded after processing or cancellation. Temporary storage needs separately approved visible TTL, immediate user deletion and verified purge on expiry.

## Phase 0.5 research inventory (live comparisons pending)
At trial time verify current model IDs, support for each language and region, prices and privacy terms against official documentation. Record dated links. Exclude unavailable options explicitly. These are candidates only.

| Task | Candidates | Additional comparisons alongside A–G |
| --- | --- | --- |
| Tutor | Google Gemini, OpenAI GPT, Anthropic Claude | Teaching effectiveness, Telugu comprehension, natural dialogue, correction accuracy, context, schemas, latency, privacy and cost |
| English STT | Azure Speech, Google Speech-to-Text, OpenAI transcription, Deepgram | Indian English, hesitation, grammatical mistakes, noise and repeat reliability |
| Telugu STT | Sarvam AI, Google Speech-to-Text, Azure Speech | Natural speech, code-switching and regional variation with native reviewers |
| Assessment | Azure Pronunciation Assessment, Speechace | Apply A to each supported locale. Separate accent and intelligibility |
| English TTS | ElevenLabs, Azure Speech, Google Text-to-Speech, OpenAI TTS | Pronunciation, naturalness, clarity, learner preference, speed and latency |
| Telugu TTS | Sarvam AI, Azure Speech, Google Text-to-Speech | Native ratings for comprehension, naturalness, pronunciation and mixed-language prompts |
| Translation | General LLMs, Sarvam AI, IndicTrans2 | Compare contextual meaning and teaching explanations against bilingual references for ambiguous phrases. Mark absent explanation support |
| Voice | Baseline turn-based STT → LLM → TTS, OpenAI Realtime, Gemini Live, LiveKit pipelines | Repeat pauses and interruptions on mobile. Measure end of speech to audible reply, cutoff and recovery times, turn control, quality, corrections, independent assessment compatibility, privacy and session cost |

Add other models or specialised assessors only with documented advantages. Retain turn-based delivery unless comparative results justify change and approval is obtained.
Deliver a reproducible versioned runner with shared consent-cleared inputs, human-reviewed references, configuration, scoring rubric and replay instructions. Publish comparison tables of measured latency, applicable accuracy, qualitative teaching reviews, cost and privacy, limitations and unsupported fields. Recommend primary and fallback per task or explicitly defer if evidence is inadequate.

Extend E on physical Android to measure conversation latency and test screen lock, app switching, background suspension, resume and process termination during recording and playback. Verify track release, permission recovery and discarded content. Escalate material browser limitations to the mobile alternatives in DECISIONS.

## Consolidated offline runner
Use one review per major phase in [ROADMAP](ROADMAP.md). Foundation and selection precede UI, onboarding, tutor, pronunciation, bilingual lessons, adaptive memory, recognition, production and learner feedback. Apply the [final shortlist](research/PHASE_0_5_REPORT.md) over the broader research inventory. Live validation gates each relevant integration. Earlier planning labels in the research archive do not create additional phases.

From root with Python 3.13 and Node 22.24:
```sh
python3 -m unittest discover -s benchmarks
node benchmarks/audio.mjs
python3 -m venv /tmp/mec-synth
/tmp/mec-synth/bin/pip install espeakng-loader==0.2.4
/tmp/mec-synth/bin/python benchmarks/synthetic.py
```
Chrome defaults to macOS. Set CHROME to another Chrome executable if needed. Browser probe uses fake audio in a muted temporary profile. Local synthetic output goes to ignored benchmarks/private/fixtures. Optional macOS Indian English pipeline check: `say -v Rishi -o benchmarks/private/fixtures/rishi.aiff "Um, I, I need a ticket"`. Keep generated material local. No distribution or external use rights assumed.

### Response replay after authorisation
Run `python3 benchmarks/evaluate.py benchmarks/private/run.jsonl --provider azure --provider google > benchmarks/private/report.json`. Omit filters for all. No API calls. Keep inputs and results private, exclude secrets, and review metadata before sharing. One line per attempt with provider (azure/google/sarvam/openai/anthropic), model, version (resolved revision), region, locale, config (nonempty object including endpoint, input revision, settings and cold/warm), date (ISO UTC), task, case, trial (1-based), status (ok/error/timeout/unsupported), ms and usd (null if unknown). Optional measure(call) wraps a callable that enforces its own deadline. Use observed billing units. Never include credentials or learner content.

For success supply response as the provider JSON object. Tasks use cases.json. Tutor and speech cases use dictionary keys, drills and listen use exact text. Speech accepts Azure detailed lexical, Google synchronous results, Sarvam transcript or OpenAI text. Compare like-for-like cases and separate locales and modes. Word and character errors use NFC, casefolding and punctuation separation. CER counts Unicode code points without spaces. Means are per case attempt, not pooled. Filler and switch recall count expected tokens only. The rewrite trigger flags one known substitution for human inspection. Independently transcribe real authorised examples before scoring. Synthetic scripts are neither reviewed transcripts nor ground truth.

Tutor prompt: “Act as a patient English teacher. Give one short response. Use Telugu when asked. Preserve valid English, ask when ambiguous and never infer pronunciation from text. Return a JSON object with action (correct, keep, teach, reply or clarify) and a nonempty reply.” Send only the first array element as user text. The other elements are provisional action and guidance for reviewers. Replay Chat Completions, Gemini generateContent or Anthropic Messages. Structural validity and action agreement cannot judge the reply itself.

For Azure detailed drill responses provide optional labels in reference order, each [zero-based returned word index or null, human judgement]. Use intelligible, meaning_change, unclear or omission. Two independent listeners must adjudicate first. Count explicit None versus Mispronunciation only on aligned intelligible or meaning-changing segments. Report judged denominators, excluded positions, omissions and insertions separately. Coverage measures fields present per returned word. Never infer error from missing data. Review speaker-level differences before aggregating.

Blind human review uses pass / revise / fail with evidence and reviewer disagreement. Tutor axes: accurate minimal correction, Telugu meaning and register, clarity, context, natural follow-up, adherence and invented claims. Reject any fabricated learner fact or score. Listening: randomise anonymous clips, equalise playback level, compare normal and slower delivery. Record ratings for naturalness, intelligibility, pronunciation, warmth, speed and teaching suitability in ratings. Pass requires clear meaning and comfortable delivery, revise indicates a repairable issue, fail indicates misleading or unusable output. Never use the tutor as sole judge.

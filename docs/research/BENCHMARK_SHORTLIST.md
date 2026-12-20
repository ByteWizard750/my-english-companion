# Phase 0.5 research queue (historical)

20 December 2026 · Documentation review only · [Source key and evidence limits](RESEARCH_SOURCES.md)

**No provider has passed live evaluation or personal-data clearance.** The queue identifies comparisons worth preparing. See [provider evidence](PROVIDER_CAPABILITY_MATRIX.md), [locale evidence](PRONUNCIATION_CAPABILITY_MATRIX.md), [terms](PROVIDER_PRIVACY_MATRIX.md) and [cost](OPERATING_COST_ESTIMATES.md).

## Eligibility before ranking
1. Require permitted evaluation and intended product use, documented privacy controls and spend approval before any external trial. Require the exact locale, mode and usable evidence for the particular task. Unknown means hold.
2. Reject educational claims without reviewer agreement. False accent corrections, invented scores and fabricated learner facts disqualify a configuration even when inexpensive.
3. Compare eligible options in order of learning effectiveness, pronunciation validity, Indian English and Telugu suitability, conversational naturalness, reliability and latency, privacy/security beyond the minimum, maintenance and finally operating cost within budget. Record trade-offs, not a synthetic aggregate.

|Task|First comparison|Decision rationale and fallback|
|---|---|---|
|Assessment|Azure en-IN against en-US on identical clips. en-GB sensitivity check.|Test false correction and coverage separately. Speechace en-us/en-gb only after terms clearance. If neither valid, no score.|
|Tutor|gpt-5-mini, gemini-3.8-flash, claude-sonnet-5-5|Compare schema adherence, Telugu explanations and conversation continuity with identical evidence. One model per configuration. No second model unless paired benefit.|
|English STT|Azure en-IN lexical results versus Google chirp_3 en-IN versus saaras:v4 verbatim|Compare retention of hesitation, morphology and timing. gpt-transcribe reserve if language support and lack of word-level parity are acceptable.|
|Telugu STT|saaras:v4 verbatim and codemix, Google chirp_3 te-IN, Azure te-IN|Measure literal content and script separately. Typed Telugu remains a fallback.|
|English voice|Azure en-IN-ArjunNeural versus Google en-IN-Standard-A|Direct locale controls. Add another adult voice before inferring an engine effect from one speaker.|
|Telugu voice|Azure te-IN-ShrutiNeural, Google te-IN-Chirp3-HD-Achernar and Sarvam bulbul:v3|Native-speaker clarity, pace and mixed names. v4-flash conditional on commercial rights. Text remains available.|
|Translation|Tutor-only first, then mayura:v1 on the same difficult subset|Keep independent human references. Escalate to IndicTrans2 or cloud translation only if persistent semantic errors justify it.|
|Voice architecture|Turn-based A as control. Native gpt-realtime-2.1 or gemini-live-1 and one modular streaming comparator only after consent, access and latency need|Require intelligible replies and inspectable evidence. No automatic adoption of agents or duplex infrastructure.|

## Deferred or excluded
DeepSeek and Qwen lack a demonstrated incremental teaching benefit and cleared data terms. Deepgram, AssemblyAI and Speechmatics remain useful if the first set deletes fillers. Whisper and local Indic models require compute and licence review. ELSA and SpeechSuper lack sufficient locale and retention evidence. ElevenLabs and Cartesia lack evidence of superior educational clarity in the target voices. Avoid retiring OpenAI TTS and transcription IDs. Reject STT confidence, alignments or tutor estimates as substitute pronunciation scores. No permanent vendor rejection follows from missing documentation.

## Original protocol (see the consolidated Phase 0.5 report for implementation)
- Freeze a manifest of consent-cleared case IDs, expected words, acceptable variants, locale and script, acoustic condition, task and reference revision. Use the [existing corpus and protocol](../VALIDATION_PLAN.md). Separate calibration and held-out speakers. No actual learner required for the first round.
- Obtain verbatim bilingual references and blind intelligibility judgements independently. Adjudicate disputes before provider comparison. Include native Telugu regional variation and fluent Indian English controls. Never use vendor output as another system’s ground truth.
- Record provider, pinned revision, region, parameters, transformation history, schema, attempt, cold/warm, timings, units, error class and unavailable fields. Randomise order. Pair identical inputs. Keep raw content out of logs.
- Compare word error rate, grammatical rewrite rate, omitted fillers, script accuracy, false correction rate per intelligible word, missed meaning changes, schema validity, unsupported claims, task completion, listener preference, p50/p95 and per-session cost. Report numerator, denominator, speaker variation, failures and uncertainty. Avoid claims from small samples.
- Before running, agree minimum acceptable evidence, false-correction tolerance and spend stop. Return a primary, fallback or explicit abstention per task. Require independent review before integration.

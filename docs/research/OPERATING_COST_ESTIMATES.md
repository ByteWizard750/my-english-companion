# One learner · 30-day monthly sensitivity

20 December 2026 · Documentation review only · [Source key and evidence limits](RESEARCH_SOURCES.md)

Planning arithmetic only. Currency conversion uses [Federal Reserve DEXINUS via FRED](https://fred.stlouisfed.org/data/DEXINUS) [DC](https://fred.stlouisfed.org/data/DEXINUS) for 11 December 2026, ₹92.33/USD. Rounded independently. Excludes taxes, FX spread, retries, free allowances, credits, commitments and promotional discounts. Reprice at purchase.

## Explicit workload
Let M = 30 × daily minutes. Per minute assume 0.4 min conversation input, 0.1 min separately assessed scripted speech, 0.4 min tutor audio (300 characters), 0.1 min silence. One tutor call averaging 1,000 billable input tokens including history and 100 output including reasoning. No duplicate recognition on drills. Silence billing and repeated context can change the outcome.

Reference A uses gpt-5-mini $0.25/$2 per million in/out [EE](https://developers.openai.com/api/docs/models/gpt-5-mini), Google V2 standard recognition $0.016/min [BD](https://cloud.google.com/speech-to-text), Google Standard voice $4/M characters [IE](https://cloud.google.com/text-to-speech/pricing) [CM](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types). Azure assessment baseline is tied to standard STT [DH](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool) [BI](https://azure.microsoft.com/en-us/pricing/details/speech/). **$1/hour is a hypothetical planning input**, not a confirmed regional price. Excludes prosody and extra meters. Replace assessment line with M × 0.1 × quoted hourly rate / 60. A local existing host and network assume no incremental rent, no object storage and no metered egress. A hosted deployment must add actual compute, backups and outbound GB × tariff. No infrastructure vendor selected.

|Monthly component or alternative|10 min/day|20 min/day|30 min/day|
|---|---:|---:|---:|
|Tutor|$0.14 / ₹12|$0.27 / ₹25|$0.41 / ₹37|
|STT|$1.92 / ₹177|$3.84 / ₹355|$5.76 / ₹532|
|Assessment|$0.50 / ₹46|$1.00 / ₹92|$1.50 / ₹138|
|TTS|$0.36 / ₹33|$0.72 / ₹66|$1.08 / ₹100|
|Infrastructure|$0.00 / ₹0|$0.00 / ₹0|$0.00 / ₹0|
|Storage|$0.00 / ₹0|$0.00 / ₹0|$0.00 / ₹0|
|Network|$0.00 / ₹0|$0.00 / ₹0|$0.00 / ₹0|
|Total|$2.92 / ₹269|$5.83 / ₹538|$8.75 / ₹807|
|Realtime|$11.52 / ₹1064|$23.04 / ₹2127|$34.56 / ₹3191|
|NativeWithDrills|$12.02 / ₹1110|$24.04 / ₹2220|$36.06 / ₹3329|
|SarvamSTT|$0.64 / ₹59|$1.27 / ₹118|$1.91 / ₹176|
|SarvamVoice|$1.95 / ₹180|$3.90 / ₹360|$5.85 / ₹540|
|ELSA|$0.96 / ₹89|$1.92 / ₹177|$2.88 / ₹266|
|Speechace|$40.00 / ₹3693|$40.00 / ₹3693|$40.00 / ₹3693|

**Total** includes only the seven preceding components. Rows below it are alternatives, never additive by default.

- Realtime replaces conversation recognition, tutor and synthesis. gpt-realtime-2.1 audio-only [CC](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) [EH](https://developers.openai.com/api/docs/guides/realtime-costs) at $32/$64 per million uncached input/output and approximately 600/1,200 tokens per audio minute. NativeWithDrills adds the same assessment proxy. These are partial estimates before text, replayed context, auxiliary transcription, session overhead, tool calls and network. For incremental uncached text add $4/$24 per million input/output. Hosted agent compute and relay pricing remain open.
- Sarvam replacement lines use ₹0.49/min recognition and ₹2/1,000 characters bulbul:v4-flash PAYG [EG](https://docs.sarvam.ai/api/getting-started/pricing). v3 costs ₹3/1,000. Recheck rights and silent-duration metering. A mixed-language voice split should weight characters by actual output.
- ELSA Standard scripted [E](https://elsaspeak.com/en/elsa-api/) assumes exactly 15-second clips at $0.008 per unit. Shorter clips may trigger extra units. Speechace Basic [D](https://shop.speechace.com/subscription/signup-api/speechace-for-developers/speechace_api_2024_basic) is a $40 monthly minimum for 5,000 15-second calls covering the assumed 120/240/360 units if the required endpoint is included. Ignore trial savings. Verify plan features.
- A second fully tariff-based illustration replaces the Azure proxy with ELSA scripted. Monthly reference totals become **$3.38 / ₹312, $6.75 / ₹623, $10.13 / ₹935**. This price comparison gives no privacy or assessment approval.

### Native audio sensitivity
Google gemini-live-1 [EA](https://ai.google.dev/gemini-api/docs/pricing) lists $0.005/min audio input and $0.018/min output. The same 40%/40% fractions give $2.76 / ₹255, $5.52 / ₹510 and $8.28 / ₹764 for audio alone. Add separate assessment, billed text ($0.75/$4.50 per million), history and tools. If input stays open for the entire lesson, audio alone rises to $3.66, $7.32 and $10.98 respectively. Do not treat these as equivalent tutoring outcomes.

## Other candidate substitutions
|Meter|Published basis|Illustration at 20 minutes/day|
|---|---|---|
|Gemini 3.8 Flash [GA](https://aistudio.google.com/docs/pricing)|$1.50/$7.50 per million from 1 Jan 2027. Temporary $0.75/$3.75 through 31 Dec 2026.|$1.35 ≈ ₹125 tutor at announced regular rates|
|Claude Haiku 5.5 [CG](https://platform.claude.com/docs/en/models/haiku-5-5/overview)|From $0.10/$0.50 per million, confirm applicable routing and tier|From $0.09 ≈ ₹8 tutor|
|gpt-transcribe [HF](https://developers.openai.com/api/docs/models/gpt-transcribe)|$0.0045/min|$1.08 ≈ ₹100 recognition|
|Google Chirp 3 HD [IE](https://cloud.google.com/text-to-speech/pricing) [HA](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types)|$30/M characters|$5.40 ≈ ₹499 synthesis|
|Azure STT and neural TTS [BI](https://azure.microsoft.com/en-us/pricing/details/speech/)|Regional price unavailable in reviewed rendering|240/60 × quoted recognition hourly rate plus 0.18 × voice price/M|

Reconcile observed invoice units against tokens, rounding per clip, silence, cached context, concurrency tier, retries and free thresholds. No universal free training budget or deployment price is implied.

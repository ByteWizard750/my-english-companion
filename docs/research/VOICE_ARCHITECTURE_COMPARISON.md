# Voice architecture and teaching control

20 December 2026 · Documentation review only · [Source key and evidence limits](RESEARCH_SOURCES.md)

**Provisional baseline A.** Retain manual tap-to-talk with optional streaming playback. Measure whether B or C helps a hesitant learner finish a thought and learn from the response. This is an engineering comparison, not latency data.

|Question|A · STT → tutor → TTS|B · native speech dialogue|C · modular streaming|
|---|---|---|---|
|First audible reply|Upload or finalise audio, recognise, generate first complete clause, buffer and play|Model can emit audio without waiting for a separate text chain|Overlap interim recognition, clause generation and synthesis. Wait for stable words before correcting|
|End to end|Serial tail from slow stages. Easy to instrument|Variable turn detection, model and network. Include session setup|Queue and jitter tails may erase overlap gains|
|Interruption|Explicit stop and retry, predictable for pauses|Test automatic turn end, false cuts and interruption cancellation|Tune VAD, semantic endpoint and barge-in. Flush buffered speech on cancel|
|Teaching and context|Inspect literal transcript and structured correction before speech. Send bounded editable context|Natural exchange may precede review. Audit transcript and what actually played. Rebuild context after disconnect|Use final text for correction and preserve only audible assistant content in future turns|
|Original audio and assessment|Isolate a consented drill clip in memory|Capture the local mic track before transport. Verify SDK access. Never reconstruct learner speech from generated text|Fork decoded learner channel before mixing. Separate assessor with explicit consent|
|Telugu and English|Independent language and voice selection|Verify mixed mode for exact model and voice|Language-aware routing possible but interim script changes can destabilise responses|
|Mobile and failure|Bounded HTTP retries with one turn ID|WebRTC or socket session restart. Avoid replaying unacknowledged turns|Reconnect each stream, reconcile final event and cancel stale audio|
|Privacy and reliability|Several vendors see limited inputs. Per-step fallback|One service may receive continuous audio and context. Harder component failover|Multiple processors, transport logs, agent state and potential duplicate streams|
|Operations and cost|Django request boundary and three meters|Audio tokens, context replay, optional side transcript, separate drills|Agent runtime, signalling, possible relay, service meters, monitoring and concurrency|

## Candidate interfaces
- OpenAI gpt-realtime-2.1 [CC](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) [EH](https://developers.openai.com/api/docs/guides/realtime-costs) with optional transcription [DJ](https://developers.openai.com/api/docs/guides/realtime-transcription). Treat the side transcript as another recognition hypothesis. It cannot establish which words drove the audio model. Check exact browser transport, event ordering, ephemeral session access and retention before trial.
- Gemini Live gemini-live-1 (GA) versus gemini-live-duplex-1 (v1beta) [EC](https://ai.google.dev/gemini-api/docs/live). The latter prioritises English and simultaneous interaction. Google distinguishes WebRTC and WebSocket options by interface. Confirm language pair, interruption events and transcript availability for the chosen API. Do not equate broad multilingual coverage with mixed Telugu.
- LiveKit Agents turn handling [AG](https://docs.livekit.io/agents/logic/turns/) and Pipecat pipeline frames [AH](https://docs.pipecat.ai/pipecat/learn/pipeline) are orchestration options, not language models. Compare server VAD with explicit end-of-turn and local silence hints. Added infrastructure requires separate approval.

## Future comparison
Use identical prompts, device, network profiles, assessor and correction policy. Include thoughtful pauses, “yes” backchannels, deliberate interruptions, a wrong tense and Telugu switching. Mark voice end, manual release, final STT, first complete clause, first decoded sample, first audible sound, last sound and correction display on a monotonic timeline. Separate cold setup. Report median and p95 plus false turn cuts, playback continuing after stop, missed errors and recovery rate. A fast acknowledgement alone does not count as an answer.

B or C must improve learner preference or response timing without degrading correction precision, completion, privacy or evidence access. If original audio is unavailable, prohibit assessment in that path and keep an independent drill mode. See [mobile tests](MOBILE_AUDIO_FEASIBILITY.md) and [cost model](OPERATING_COST_ESTIMATES.md).

# Android audio feasibility

20 December 2026 · Documentation review only · [Source key and evidence limits](RESEARCH_SOURCES.md)

**Keep the installable PWA for the first device trial.** Desktop shell verification provides no microphone evidence. These are capability checks and proposed tests, not an implementation.

|Boundary|Evidence and design implication|Physical acceptance test|
|---|---|---|
|Consent|getUserMedia requires a secure context and user permission [AJ](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia). A phone accessing a laptop LAN IP over HTTP is not the phone’s localhost.|Use trusted HTTPS, explain recording first, grant, deny, revoke and return from settings. Verify a typed escape path and stopped tracks.|
|Capture|MediaRecorder [AI](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/isTypeSupported_static) [AI1](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder) exposes MIME probing. Positive support does not guarantee recording success.|Try audio/webm with Opus, Ogg/Opus and MP4/AAC. Record actual MIME, decode and test provider ingest. Check first/last phoneme, silence, long pause, clipping and empty blobs.|
|PCM|Web Audio AudioWorklet [AL](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet) supports audio processing on a separate audio thread. Consider only for PCM framing, metering or VAD if recorder boundaries fail.|Check actual sample rate, downmix/resample once for each contract. Compare noise suppression and automatic gain versus unprocessed speech. Measure heat and battery.|
|Playback|Autoplay policy [AN](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) can block audible starts. Unlock audio on a gesture, handle blocked play and offer replay.|Test cold launch, resume, repeat at two rates, headset disconnect, packet starvation and echo during overlap. Stream via buffered decode only for supported formats.|
|Transport|WebRTC [AM](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API) for negotiated media and jitter handling. WebSocket [CN](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) for explicit frames lacks automatic backpressure.|Bound queues, sequence frames, detect stalled acknowledgements, cancel on disconnect. Test Wi-Fi to cellular, airplane mode and packet loss. Never duplicate a turn.|
|Lifecycle|Chrome can freeze or discard pages [AK](https://developer.chrome.com/docs/web-platform/page-lifecycle-api). Installation does not guarantee background mic execution.|Lock, switch apps, receive a call, kill and reopen. Stop capture on interruption, disclose lost recordings, resume only by choice. No persistent retry queue by default.|
|Routing|Android Bluetooth routing differs by hardware and profile [HN](https://developer.android.com/develop/connectivity/bluetooth/ble-audio/overview). Browser device labels do not prove active input.|Test built-in mic, wired and Bluetooth headset. Change route mid-recording, verify actual input, delay, reverb and playback level.|

Test browser and installed modes on the intended handset plus a lower-memory reference phone. Log OS, Chrome build, audio route and network without learner content. Include TalkBack, large text, focus, visible recording state, stop target and captions. For retry, retain a failed clip only in active memory with a clear discard control. No service-worker cache, IndexedDB, logs or background uploads of audio.

## Migration decision
First isolate failures by comparing the same device, clip and network in Chrome and a native recorder. Separate provider delays from device failures.

- Capacitor [HK](https://capacitorjs.com/) keeps the React interface and adds native plugin access. A WebView alone does not solve routing. First alternative if a narrow plugin fixes a reproducible issue.
- React Native native modules [HL](https://reactnative.dev/docs/native-platform) permit Android audio bindings with TypeScript logic reuse but require rebuilding the DOM interface.
- Flutter platform channels [HM](https://docs.flutter.dev/platform-integration/platform-channels) can bridge native audio with a Dart UI rewrite. Require a measured cross-device advantage.
- Native Android [HN](https://developer.android.com/develop/connectivity/bluetooth/ble-audio/overview) provides the most direct platform route controls, with separate client maintenance and ongoing OS permission constraints.

Escalate only if repeated lost audio, blocked accessibility, audible clipping or latency materially prevents lesson completion after browser remediation. Re-run identical tasks before proposing migration.

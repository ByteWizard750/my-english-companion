import { useState, useEffect, useRef } from "react";
import { Play, Pause, Square } from "lucide-react";
import { direct } from "./teacher";
let current: HTMLAudioElement | undefined,
  ctx: AudioContext | undefined,
  analyser: AnalyserNode | undefined;
const data = new Float32Array(512);
export function stopVoice() {
  if (current) {
    current.pause();
    current.currentTime = 0;
    current = undefined;
    direct({ kind: "playback", playing: false });
  }
}
export function holdFrame() {
  return (
    !!current?.paused &&
    !current.ended &&
    current.currentTime > 0 &&
    !current.error
  );
}
const bands = new Uint8Array(256);
export function brightness() {
  if (!analyser || !current || current.paused || !ctx) return 0;
  analyser.getByteFrequencyData(bands);
  const bin = ctx.sampleRate / 512;
  let high = 0,
    low = 0;
  for (let i = 1; i < bands.length && i * bin < 4500; i++) {
    if (i * bin > 1700) high += bands[i];
    else low += bands[i];
  }
  return high / (high + low + 1);
}
export function energy() {
  if (!current || current.paused || !analyser) return 0;
  analyser.getFloatTimeDomainData(data);
  return Math.min(
    1,
    Math.sqrt(data.reduce((s, v) => s + v * v, 0) / data.length) * 7,
  );
}
export function Voice({
  clip,
  label = "Hear Maya",
  heard,
  auto = false,
  onPhase,
}: {
  clip: string;
  label?: string;
  auto?: boolean;
  onPhase?: (v: boolean) => void;
  heard?: () => void;
}) {
  const ref = useRef<HTMLAudioElement>(null),
    nodes = useRef<{
      source: MediaElementAudioSourceNode;
      meter: AnalyserNode;
    } | null>(null);
  const [phase, set] = useState("ready"),
    [rate, speed] = useState(0.85);
  const active = phase === "playing";
  useEffect(() => {
    const audio = ref.current!;
    set("ready");
    if (auto) play();
    return () => {
      if (!audio.paused) audio.pause();
      if (current === audio) {
        current = undefined;
        direct({ kind: "playback", playing: false });
      }
    };
  }, [clip]);
  useEffect(
    () => () => {
      nodes.current?.source.disconnect();
      nodes.current?.meter.disconnect();
    },
    [],
  );
  function play() {
    const audio = ref.current!;
    if (active) {
      audio.pause();
      return;
    }
    if (current !== audio) current?.pause();
    current = audio;
    try {
      ctx ??= new AudioContext();
      void ctx.resume();
      if (!nodes.current) {
        const source = ctx.createMediaElementSource(audio),
          meter = ctx.createAnalyser();
        meter.fftSize = 512;
        source.connect(meter).connect(ctx.destination);
        nodes.current = { source, meter };
      }
      analyser = nodes.current.meter;
    } catch {
      analyser = undefined;
    }
    audio.playbackRate = rate;
    audio.play().catch(() => set("unavailable"));
  }
  return (
    <div className="voice">
      <audio
        ref={ref}
        preload="none"
        src={
          clip.startsWith("data:audio/wav;base64,")
            ? clip
            : "/voice/" + clip + ".mp3"
        }
        onPlaying={() => {
          set("playing");
          onPhase?.(true);
          direct({ kind: "playback", playing: true });
        }}
        onPause={(e) => {
          onPhase?.(false);
          if (current === e.currentTarget)
            direct({ kind: "playback", playing: false });
          set(
            e.currentTarget.currentTime && !e.currentTarget.ended
              ? "paused"
              : "ready",
          );
        }}
        onEnded={() => {
          onPhase?.(false);
          set("ready");
          heard?.();
        }}
        onError={() => {
          onPhase?.(false);
          set("unavailable");
          if (current === ref.current)
            direct({ kind: "playback", playing: false });
        }}
      />
      <button type="button" onClick={play}>
        {active ? <Pause /> : <Play />}
        {active ? "Pause audio" : phase === "paused" ? "Resume audio" : label}
      </button>
      {(active || phase === "paused") && (
        <button
          type="button"
          aria-label="Stop audio"
          onClick={() => {
            ref.current!.pause();
            ref.current!.currentTime = 0;
            set("ready");
          }}
        >
          <Square />
        </button>
      )}
      <select
        aria-label={label + " speed"}
        value={rate}
        onChange={(e) => {
          speed(+e.target.value);
          ref.current!.playbackRate = +e.target.value;
        }}
      >
        {[0.7, 0.85, 1, 1.15].map((x) => (
          <option value={x} key={x}>
            {x}×
          </option>
        ))}
      </select>
      {phase === "unavailable" && (
        <small role="status">Audio unavailable. Retry when online.</small>
      )}
    </div>
  );
}

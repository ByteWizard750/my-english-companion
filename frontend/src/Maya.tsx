import { useEffect, useState, useRef } from "react";
import { controller, poses, type AvatarEvent } from "./teacher";
export type Mood =
  | "asking"
  | "demonstrating"
  | "explaining"
  | "correcting"
  | "idle"
  | "greeting"
  | "listening"
  | "thinking"
  | "speaking"
  | "encouraging"
  | "celebrating"
  | "paused"
  | "recovery";
export function Maya({
  state = "idle",
  animated = false,
}: {
  state?: Mood;
  animated?: boolean;
}) {
  const [talk, set] = useState(false),
    [cue, change] = useState<Mood>(),
    [failed, fail] = useState(false);
  useEffect(() => {
    const apply = (e: Event) => {
      const v = (e as CustomEvent<AvatarEvent>).detail;
      if (v.kind === "playback") set(v.playing);
      if (v.kind === "emotion") change(v.state);
    };
    controller.addEventListener("cue", apply);
    return () => controller.removeEventListener("cue", apply);
  }, []);
  const mood = state === "paused" ? state : talk ? "speaking" : (cue ?? state);
  if (animated && typeof matchMedia !== "undefined")
    return <Portrait mood={mood} />;
  return (
    <span role="img" aria-label={"Maya · " + mood} className={"maya " + mood}>
      {failed ? (
        <b>Maya</b>
      ) : (
        <img
          key={poses[mood]}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => fail(true)}
          width="480"
          height="480"
          src={"/studio/maya" + poses[mood] + ".webp"}
        />
      )}
    </span>
  );
}
import { energy, holdFrame } from "./Voice";
function Portrait({ mood }: { mood: Mood }) {
  const [status, show] = useState("loading"),
    canvas = useRef<HTMLCanvasElement>(null),
    image = useRef<HTMLImageElement>(null),
    live = useRef(mood);
  useEffect(() => {
    live.current = mood;
  }, [mood]);
  useEffect(() => {
    const el = canvas.current!,
      pic = image.current!,
      query = matchMedia("(prefers-reduced-motion: reduce)");
    let close: (() => void) | undefined,
      disposed = false;
    async function mount() {
      close?.();
      close = undefined;
      if (
        query.matches ||
        document.documentElement.classList.contains("still")
      ) {
        show("Still portrait · reduced motion");
        return;
      }
      try {
        const { rig } = await import("./portrait");
        await pic.decode();
        if (disposed) return;
        close = rig(
          el,
          pic,
          () => (holdFrame() ? "paused" : live.current),
          energy,
          () => show("Still portrait · graphics interrupted"),
        );
        show("live");
      } catch {
        show("Still portrait · animation unavailable");
      }
    }
    void mount();
    const observer = new MutationObserver(() => void mount());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    query.addEventListener("change", mount);
    return () => {
      observer.disconnect();
      disposed = true;
      close?.();
      query.removeEventListener("change", mount);
    };
  }, []);
  return (
    <span
      className={"maya rig " + mood}
      role="img"
      aria-label={"Maya · " + mood}
    >
      <img
        ref={image}
        hidden={status === "live"}
        src="/studio/maya1.webp"
        alt=""
      />
      <canvas
        width="480"
        height="480"
        ref={canvas}
        hidden={status !== "live"}
      />
      {status !== "live" && (
        <small>{status === "loading" ? "Loading Maya…" : status}</small>
      )}
    </span>
  );
}

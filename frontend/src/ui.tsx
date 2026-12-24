import { direct } from "./teacher";
import {
  useEffect,
  useState,
  useContext,
  createContext,
  useRef,
  type ReactNode,
} from "react";
import {
  ChevronRight,
  Volume2,
  X,
  Languages,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
export const defaults = {
  mode: "Bilingual",
  speed: "1",
  large: false,
  reduced: false,
};
export const Settings = createContext({
  prefs: defaults,
  drill: null as null | {
    mode: keyof typeof import("./fixtures").drills;
    index: number;
  },
  remember: (value: {
    mode: keyof typeof import("./fixtures").drills;
    index: number;
  }) => {
    void value;
  },
  update: (_patch: Partial<typeof defaults>) => {
    void _patch;
  },
});
export function Back({ fallback = "/" }: { fallback?: string }) {
  const go = useNavigate();
  return (
    <button
      className="quiet"
      onClick={() => (history.state?.idx ? go(-1) : go(fallback))}
    >
      <ArrowLeft />
      Back
    </button>
  );
}
export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="dialog-title">
      <div className="flex justify-between items-center">
        <h2 id="dialog-title">{title}</h2>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Telugu({ children }: { children: string }) {
  const { prefs } = useContext(Settings);
  const [show, set] = useState(prefs.mode === "Telugu-supported");
  useEffect(() => set(prefs.mode === "Telugu-supported"), [prefs.mode]);
  return (
    <div>
      <button className="quiet" aria-expanded={show} onClick={() => set(!show)}>
        <Languages />
        {show
          ? "Hide Telugu"
          : prefs.mode === "Bilingual"
            ? "తెలుగులో చూడండి"
            : "Show Telugu"}
      </button>
      {show && (
        <p className="hint" lang="te">
          {children}
        </p>
      )}
    </div>
  );
}
export function Choices({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: string[];
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {items.map((s) => (
        <button key={s} aria-pressed={s === value} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}
export function Assistance() {
  const { prefs, update } = useContext(Settings);
  return (
    <>
      <p>
        Choose when to see Telugu hints. Sample translations are awaiting
        review.
      </p>
      <Choices
        label="Language assistance"
        items={["Telugu-supported", "Bilingual", "English-focused"]}
        value={prefs.mode}
        onChange={(mode) => update({ mode })}
      />
      <small>
        {prefs.mode === "Telugu-supported"
          ? "Hints open automatically."
          : prefs.mode === "Bilingual"
            ? "Open hints using the Telugu label."
            : "English labels with optional Telugu help."}
      </small>
    </>
  );
}
export function Speed() {
  const { prefs, update } = useContext(Settings);
  return (
    <label>
      Speaking speed
      <select
        value={prefs.speed}
        onChange={(e) => update({ speed: e.target.value })}
      >
        {["0.75", "1", "1.25"].map((s) => (
          <option key={s} value={s}>
            {s}×
          </option>
        ))}
      </select>
    </label>
  );
}
export function Listen({
  text,
  label = "Listen",
  onPlayed,
}: {
  text: string;
  label?: string;
  onPlayed?: () => void;
}) {
  const { prefs } = useContext(Settings);
  const [status, set] = useState("");
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (active.current) {
        active.current = null;
        direct({ kind: "playback", playing: false });
        window.speechSynthesis?.cancel();
      }
    },
    [text],
  );
  function play() {
    const synth = window.speechSynthesis;
    if (active.current) {
      active.current = null;
      direct({ kind: "playback", playing: false });
      synth.cancel();
      set("");
      return;
    }
    const voice = synth
      ?.getVoices()
      .filter((v) => v.localService && /^en/i.test(v.lang))
      .sort(
        (a, b) => Number(b.lang === "en-IN") - Number(a.lang === "en-IN"),
      )[0];
    if (!voice) {
      set("Local voice unavailable. Read the example aloud.");
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = Number(prefs.speed);
    active.current = u;
    u.onstart = () => {
      if (active.current === u) direct({ kind: "playback", playing: true });
    };
    u.onend = u.onerror = (e: SpeechSynthesisEvent) => {
      if (active.current === u) {
        active.current = null;
        direct({ kind: "playback", playing: false });
        if (e.type === "end") onPlayed?.();
        set(e.type === "error" ? "Playback failed. Try again." : "");
      }
    };
    set("Speaking");
    synth.speak(u);
  }
  return (
    <span className="listen">
      <button onClick={play} className="quiet">
        <Volume2 />
        {status === "Speaking" ? "Stop playback" : label}
      </button>
      <span role="status">{status && status !== "Speaking" && status}</span>
    </span>
  );
}
export function Row({
  to,
  icon: Icon,
  title,
  sub,
  color = "mint",
}: {
  to: string;
  icon: LucideIcon;
  title: string;
  sub: string;
  color?: string;
}) {
  return (
    <Link className="row" to={to}>
      <span className={"tile " + color}>
        <Icon />
      </span>
      <span className="grow">
        <strong>{title}</strong>
        <small>{sub}</small>
      </span>
      <ChevronRight />
    </Link>
  );
}

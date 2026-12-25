import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mic, Headphones, Check } from "lucide-react";
import { useAccount } from "./account";
import { course, type Focus } from "./soundCourse";
import { dateLabel } from "./director";
import { Maya } from "./Maya";
import { Voice, stopVoice } from "./Voice";
import { encodeTurn } from "./record";
import { contourPath, extractPitchContour } from "./pitch";
import data from "./v4.json";
import "./sounds.css";

export type Evidence = {
  target: number;
  checks: number;
  guided: number;
  hits: number;
  streak: number;
  last: string;
  due: number;
};
const link = (id: string) => "/studio?sound=" + id;
export function SoundReview({ all = false }: { all?: boolean }) {
  const { student } = useAccount();
  if (!student?.sounds) return null;
  const rows = course
    .filter((x) => student.sounds?.[x.id]?.due)
    .sort((a, b) => student.sounds![a.id].due - student.sounds![b.id].due);
  return (
    <section className="soundReview">
      {all && <h2>Pronunciation practice</h2>}
      {rows.slice(0, all ? rows.length : 1).map((x) => {
        const s = student.sounds![x.id];
        return (
          <Link key={x.id} to={link(x.id)}>
            <strong>{x.title}</strong> ·{" "}
            {s.due <= student.day ? "Review now" : "Review " + dateLabel(s.due)}
            <small>
              {s.guided} self-rehearsals · {s.hits}/{s.checks}{" "}
              {x.audio ? "listening" : "concept"} checks correct
              {s.last === "revisit" ? " · Compare again" : ""}
            </small>
          </Link>
        );
      })}
      {all && <Link to="/studio">Explore sounds with Maya →</Link>}
    </section>
  );
}

function Diagram({ x }: { x: Focus }) {
  const [other, swap] = useState(false);
  if (!x.diagram) return null;
  if (x.diagram === "stress")
    return (
      <div className="beats">
        {x.ipa.split(" · ").map((w) => (
          <div key={w}>
            {w
              .split("·")
              .map((v) =>
                v === v.toUpperCase() ? (
                  <strong key={v}>{v}</strong>
                ) : (
                  <span key={v}>{v}</span>
                ),
              )}
          </div>
        ))}
      </div>
    );
  const lip = x.diagram === "lip";
  const label = lip
    ? other
      ? "Rounded lips · no contact"
      : "Top teeth touch lower lip"
    : other
      ? "Tongue stays behind teeth"
      : "Tongue tip between teeth";
  return (
    <div className="diagram">
      <svg viewBox="0 0 240 114" role="img" aria-label={label}>
        <rect width="240" height="114" rx="22" fill="#193e43" />
        <path
          fill="#e68c81"
          d={
            lip && other
              ? "M86 57a34 41 0 1 0 68 0a34 41 0 1 0 -68 0M103 57a17 24 0 1 1 34 0a17 24 0 1 1 -34 0"
              : "M19 54 Q86 -2 120 19 Q154 -2 221 54 Q120 150 19 54"
          }
          fillRule="evenodd"
        />
        {!(lip && other) && (
          <>
            <path fill="#482539" d="M36 54Q120 16 204 54Q120 108 36 54" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={57 + i * 21}
                y={35 + Math.abs(2.5 - i) * 3}
                width={20}
                height={lip ? 25 : 17}
                rx="4"
                fill="ivory"
              />
            ))}
            {lip ? (
              <path fill="#ec9288" d="M36 54Q120 65 204 54Q120 136 36 54" />
            ) : (
              <>
                <path
                  fill="#fe9fa4"
                  d={
                    other
                      ? "M85 76Q120 53 155 76Q120 85 85 76"
                      : "M76 59Q120 46 164 59Q156 101 120 98Q84 101 76 59"
                  }
                />
                <path
                  d="M87 57l-50 18 10 -12m-10 12 16 2 M153 57l50 18 -10 -12m10 12 -16 2"
                  fill="none"
                  stroke="#90fff4"
                  strokeWidth="3"
                />
              </>
            )}
          </>
        )}
      </svg>
      <div>
        <strong>{x.examples[Number(other)]}</strong>
        <p>{label}</p>
        <button onClick={() => swap(!other)}>
          Show {x.examples[Number(!other)]}
        </button>
      </div>
    </div>
  );
}

function Recorder({ x, onSave }: { x: Focus; onSave: () => Promise<boolean> }) {
  const [phase, set] = useState("ready"),
    [clip, save] = useState(""),
    [contour, setContour] = useState(""),
    [note, tell] = useState(""),
    [attempt, count] = useState(0),
    [mode, pick] = useState(0);
  const rec = useRef<MediaRecorder | null>(null),
    timer = useRef(0),
    sequence = useRef(0);
  function release() {
    sequence.current++;
    clearTimeout(timer.current);
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onstop = null;
      r.stream.getTracks().forEach((t) => t.stop());
    }
    stopVoice();
  }
  useEffect(() => {
    window.addEventListener("pagehide", clear);
    return () => {
      window.removeEventListener("pagehide", clear);
      release();
    };
  }, []);
  function clear() {
    release();
    save("");
    setContour("");
    tell("");
    set("ready");
  }
  async function start() {
    clear();
    const token = sequence.current;
    set("opening");
    let stream: MediaStream | undefined;
    const close = () => stream?.getTracks().forEach((t) => t.stop());
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1 },
      });
      if (token !== sequence.current) {
        close();
        return;
      }
      const r = new MediaRecorder(stream);
      rec.current = r;
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onerror = () => {
        if (sequence.current === token) {
          clear();
          tell("Recording interrupted. Practise aloud instead.");
        }
      };
      r.onstop = async () => {
        close();
        clearTimeout(timer.current);
        if (token !== sequence.current) return;
        set("checking");
        try {
          const wav = await encodeTurn(new Blob(chunks, { type: r.mimeType }));
          if (token !== sequence.current) return;
          const raw = atob(wav);
          const n = (raw.length - 44) / 2;
          let peaks = 0;
          for (let i = 44; i < raw.length; i += 2) {
            const v = raw.charCodeAt(i) + 256 * raw.charCodeAt(i + 1);
            if (v >= 32750 && v <= 32786) peaks++;
          }
          save("data:audio/wav;base64," + wav);
          setContour(contourPath(extractPitchContour(wav)));
          count((a) => a + 1);
          tell(
            (n / 16000).toFixed(1) +
              " seconds · " +
              (peaks > n * 0.001
                ? "Possible clipping. Move a little farther away."
                : "Replay and compare with the model."),
          );
        } catch (e) {
          if (token === sequence.current)
            tell(
              e instanceof Error && e.message.startsWith("Too quiet")
                ? "Too quiet. Move closer and try again."
                : "Try a 1–19 second clip or practise aloud if audio is unsupported.",
            );
        } finally {
          if (token === sequence.current) set("ready");
        }
      };
      r.start();
      set("recording");
      timer.current = window.setTimeout(() => {
        if (r.state === "recording") r.stop();
      }, 19000);
    } catch {
      close();
      if (sequence.current === token) {
        clear();
        tell(
          "Microphone unavailable. Allow microphone access on localhost or HTTPS, or practise aloud.",
        );
      }
    }
  }
  const lines = [x.examples.join(" · "), x.line, x.task];
  return (
    <>
      <div className="practiceRow">
        {["Compare", "Read", "Speak freely"].map((v, i) => (
          <button
            key={v}
            aria-pressed={mode === i}
            onClick={() => {
              clear();
              pick(i);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <h3>{lines[mode]}</h3>
      <small>
        Private replay · stays on this page until you delete it, retry or leave.
        Only your practice record and check results are saved.
      </small>
      <div className="practiceRow">
        {phase === "ready" ? (
          <button className="action4" onClick={start}>
            <Mic size={18} />
            {clip ? "Record again" : "Record locally"}
          </button>
        ) : (
          <>
            {phase === "recording" ? (
              <button
                className="action4"
                onClick={() => {
                  if (rec.current?.state === "recording") rec.current.stop();
                }}
              >
                Stop recording
              </button>
            ) : (
              <span role="status">{phase}…</span>
            )}
            <button onClick={clear}>Cancel</button>
          </>
        )}
        {clip && <button onClick={clear}>Delete recording</button>}
      </div>
      <p role="status">
        {phase === "recording" ? "Listening · 19 seconds maximum" : note}
      </p>
      {clip && (
        <>
          <Voice clip={clip} label="Play my take" />
          {contour && (
            <figure className="contour">
              <svg
                viewBox="0 0 240 64"
                role="img"
                aria-label="Descriptive pitch contour of your recording"
              >
                <line
                  x1="0"
                  y1="32"
                  x2="240"
                  y2="32"
                  stroke="#d5cce0"
                  strokeDasharray="4 4"
                />
                <path
                  d={contour}
                  fill="none"
                  stroke="#114342"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <figcaption>
                Descriptive pitch contour (rise and fall only) — not a
                pronunciation score.
              </figcaption>
            </figure>
          )}
          <p>Take {attempt} · No speech score. Listen for the contrast.</p>
        </>
      )}
      {phase === "ready" && (
        <>
          <aside>
            <strong>Try this adjustment</strong>
            <p>{x.retry}</p>
          </aside>
          <button onClick={onSave}>I practised aloud · Check myself</button>
        </>
      )}
    </>
  );
}
export default function SoundStudio() {
  const { student, write, busy } = useAccount();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const x = course.find((c) => c.id === params.get("sound")) ?? course[0];
  const [step, move] = useState(0),
    [played, heard] = useState(false),
    [result, show] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const s = student?.sounds?.[x.id];
  const model = data.lessons[x.unit as keyof typeof data.lessons].model;
  const [pin, freeze] = useState(0);
  function go(n: number) {
    stopVoice();
    move(n);
    heard(false);
    if (s) freeze(s.target);
    requestAnimationFrame(() => {
      title.current?.focus();
      title.current?.scrollIntoView({ block: "start" });
    });
  }
  const options = x.check ? [x.check[1 + pin], x.check[2 - pin]] : x.examples;
  const ready = x.check || played;
  async function answer(choice: number) {
    if (!s || busy || result || !ready || s.target !== pin) return;
    if (await write("sounds", { topic: x.id, choice }))
      show(choice === pin ? "correct" : "retry");
  }
  return (
    <div className="lab4">
      <div className="practiceRow">
        <Link to="/">
          <ArrowLeft size={18} /> Home
        </Link>
        <Link to="/progress">My progress</Link>
      </div>
      <h1>Pronunciation Studio</h1>
      <label>
        Practice topic
        <select
          value={x.id}
          onChange={(e) => {
            navigate(link(e.target.value));
          }}
        >
          {course.map((c) => (
            <option value={c.id} key={c.id}>
              {c.title} · {c.ipa}
            </option>
          ))}
        </select>
      </label>
      <section className="labHero">
        <Maya
          animated
          state={result === "correct" ? "encouraging" : "demonstrating"}
        />
        <div>
          <small>MAYA · {step + 1} / 3</small>
          <h2 ref={title} tabIndex={-1}>
            {["Listen & notice", "Your turn", "Independent check"][step]}
          </h2>
          <strong>{x.title}</strong>
        </div>
      </section>
      <div className="labCard">
        {step !== 2 && (
          <>
            <div className="practiceRow">
              <Headphones size={20} />
              <strong>{x.ipa}</strong>
            </div>
            {x.audio?.map((n, i) => (
              <Voice
                key={n}
                label={"Hear " + x.examples[i]}
                clip={x.unit + "-" + n}
              />
            ))}
            <details open={step === 0}>
              <summary>Articulation guide</summary>
              <p>{x.cue}</p>
              <Diagram x={x} />
            </details>
            <details>
              <summary>తెలుగులో · Telugu hint</summary>
              <p lang="te">{x.te}</p>
            </details>
            <details open={!x.audio}>
              <summary>Shadow Maya · Repeat one phrase behind</summary>
              <p>{model}</p>
              <Voice clip={x.unit + "-model"} label="Hear passage" />
            </details>
          </>
        )}
        {step === 0 ? (
          <>
            <button className="action4" onClick={() => go(1)}>
              Practise with Maya →
            </button>
            <button onClick={() => go(2)}>Skip to check</button>
          </>
        ) : step === 1 ? (
          <Recorder
            x={x}
            onSave={async () => {
              const saved = await write("sounds", { topic: x.id });
              if (saved) go(2);
              return saved;
            }}
          />
        ) : !s ? (
          <p>Sign in again to save a check.</p>
        ) : (
          <>
            <h3>{x.check?.[0] ?? "Which word did you hear?"}</h3>
            {x.audio && (
              <Voice
                clip={x.unit + "-" + x.audio[pin]}
                label="Play mystery word"
                heard={() => heard(true)}
              />
            )}
            <div className="practiceRow">
              {options.map((o, i) => (
                <button
                  key={o}
                  disabled={!ready || busy || !!result || s.target !== pin}
                  onClick={() => answer(i)}
                >
                  {o}
                </button>
              ))}
            </div>
            {result ? (
              <aside aria-live="polite">
                <strong>
                  {result === "correct" ? (
                    <>
                      <Check size={17} /> Correct · {options[pin]}
                    </>
                  ) : (
                    "Compare again · " + options[pin]
                  )}
                </strong>
                <p>{result === "correct" ? x.task : x.retry}</p>
                <p>
                  {x.audio ? "Listening" : "Concept"} review ·{" "}
                  {dateLabel(s.due)}. Speaking remains unassessed.
                </p>
              </aside>
            ) : null}
            <button
              onClick={() => {
                show("");
                go(0);
              }}
            >
              Return to coaching
            </button>
            {result && (
              <Link
                to={link(course[(course.indexOf(x) + 1) % course.length].id)}
              >
                Next topic →
              </Link>
            )}
          </>
        )}
      </div>
      <p>
        Studio 1 · Draft guidance. Choose what helps you communicate. Your
        accent belongs here.
      </p>
      <div className="practiceRow">
        <Link to={"/notebook?id=" + x.unit}>Lesson notes</Link>
        <Link to="/tutor">Conversation</Link>
        <Link to="/studio?classic=1">Earlier drills</Link>
      </div>
    </div>
  );
}

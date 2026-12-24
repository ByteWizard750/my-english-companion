import SoundStudio from "./SoundStudio";
import { useAccount } from "./account";
import { LiveMaya } from "./LiveMaya";
import { comparison, type SpeechPhase } from "./teacher";
import { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Mic,
  Square,
  Pause,
  Play,
  MessagesSquare,
  X,
  ArrowRight,
  AudioLines,
  RotateCcw,
} from "lucide-react";
import { Settings, Choices, Row, Listen, Telugu, Speed, Back } from "./ui";
import { Maya, type Mood } from "./Maya";
import { LessonView } from "./Lesson";
import { drills, topics } from "./fixtures";
import { lessons } from "./course";
import { usePlan } from "./preview";
function Wave({ live }: { live: boolean }) {
  return (
    <div aria-hidden className={"bars " + (live ? "live" : "")}>
      {Array.from({ length: 39 }, (_, i) => (
        <i
          key={i}
          style={{
            height: 6 + Math.abs(Math.sin(i * 0.54) * Math.sin(i * 0.13)) * 40,
            animationDelay: -i * 0.09 + "s",
          }}
        />
      ))}
    </div>
  );
}
function Ear({ pair }: { pair: string[] }) {
  const [index, pick] = useState(() => Math.floor(Math.random() * 2)),
    [heard, hear] = useState(false),
    [choice, select] = useState("");
  return (
    <details>
      <summary>Listening challenge</summary>
      <Listen
        text={pair[index]}
        label="Play mystery word"
        onPlayed={() => hear(true)}
      />
      <div className="bank">
        {pair.map((w) => (
          <button key={w} disabled={!heard} onClick={() => select(w)}>
            {w}
          </button>
        ))}
      </div>
      <p role="status">
        {choice
          ? choice === pair[index]
            ? "Correct · " + choice
            : "Listen again and compare the sounds."
          : "Listen before choosing."}
      </p>
      <button
        onClick={() => {
          pick(Math.floor(Math.random() * 2));
          hear(false);
          select("");
        }}
      >
        New round
      </button>
    </details>
  );
}
function VoicePreview() {
  const [phase, choose] = useState<SpeechPhase>("ready");
  return (
    <details>
      <summary>Voice states · simulation</summary>
      <div className="choices">
        {(
          [
            "ready",
            "recording",
            "processing",
            "denied",
            "unavailable",
            "offline",
            "interrupted",
          ] as const
        ).map((v) => (
          <button key={v} aria-pressed={phase === v} onClick={() => choose(v)}>
            {v}
          </button>
        ))}
      </div>
      <Wave live={phase === "recording"} />
      <p role="status">
        {phase === "denied"
          ? "Permission denied. You can still read aloud."
          : phase === "unavailable"
            ? "Microphone unavailable. Try the transcript."
            : phase === "offline"
              ? "Network unavailable. Try again when connected."
              : phase === "interrupted"
                ? "Playback interrupted. Replay the line."
                : phase + " · simulated only"}
      </p>
      {phase !== "ready" && (
        <button onClick={() => choose("ready")}>Reset simulation</button>
      )}
    </details>
  );
}
function Studio() {
  const { drill, remember } = useContext(Settings);
  const { mode, index } = drill || { mode: "Word", index: 0 };
  const [text, te, tip] = drills[mode][index];
  const [phase, set] = useState("ready");
  const live = phase === "live";
  const words = text.split(" ");
  const focus =
    mode === "Word"
      ? index
        ? "POINT"
        : "COM"
      : mode === "Sentence"
        ? index
          ? "appointment."
          : "time?"
        : "·";
  return (
    <div className="focusbox soundLab">
      <Back />
      <h1>Pronunciation Studio</h1>
      <Choices
        label="Practice type"
        items={Object.keys(drills)}
        value={mode}
        onChange={(v) => {
          set("ready");
          remember({ mode: v as keyof typeof drills, index: 0 });
        }}
      />
      <section className="center" key={text}>
        <div className="model">
          <small>MODEL · {index + 1} / 2</small>
          <h2>{text}</h2>
          <Wave live={live} />
        </div>
        {mode === "Word" ? (
          <div
            className={"stress " + (index ? "middle" : "")}
            role="img"
            aria-label={
              index
                ? "Emphasise point in appointment"
                : "Emphasise com in comfortable"
            }
          >
            {(index ? ["ap", "POINT", "ment"] : ["COM", "fort", "able"]).map(
              (x) => (
                <span className={x === focus ? "emphasis" : ""} key={x}>
                  {x}
                </span>
              ),
            )}
          </div>
        ) : mode === "Sounds" ? (
          <div className="contrast">
            {[0, 1].map((j) => (
              <div key={j}>
                <svg viewBox="0 0 100 46" aria-hidden>
                  <path
                    fill="#cd546d"
                    d="M4 21Q26 10 44 9L50 12L56 9Q76 11 96 21Q50 55 4 21"
                  />
                  <ellipse
                    cx="50"
                    cy="23"
                    rx={index ? 34 : j ? 39 : 31}
                    ry={index ? 4 : j ? 5 : 9}
                    fill="#622840"
                  />
                  <path d="M24 21Q50 15 76 21Q50 25 24 21" fill="white" />
                  {index && j === 1 && (
                    <path
                      d="M10 39l5-5 4 8 6-6m52 2l4-5 4 9 6-6"
                      stroke="#5739bc"
                      fill="none"
                      strokeWidth="3"
                    />
                  )}
                </svg>
                {index
                  ? j
                    ? "Voiced /z/"
                    : "Unvoiced /s/"
                  : j
                    ? "Slight spread /iː/"
                    : "Relaxed /ɪ/"}
              </div>
            ))}
          </div>
        ) : null}
        {mode === "Sounds" && <Ear key={text} pair={text.split(" · ")} />}
        <Listen text={text} label="Play model" />
        <Speed />
        <Telugu>{te}</Telugu>
        <div className="hint">
          <strong>
            {mode === "Word"
              ? index
                ? "Stress the middle syllable · POINT"
                : "Stress the first syllable · COM"
              : mode === "Sounds"
                ? index
                  ? "Final /s/ and /z/"
                  : "Vowels /ɪ/ and /iː/"
                : "Try emphasising " + focus}
          </strong>
          {tip}
        </div>
        {mode !== "Word" && (
          <div className="bank">
            {words
              .filter((w) => w !== "·")
              .map((w) => (
                <Listen key={w} text={w} label={w} />
              ))}
          </div>
        )}
        <button
          className="mic"
          aria-label={live ? "Finish rehearsal" : "Start rehearsal"}
          onClick={() => set(live ? "finished" : "live")}
        >
          {live ? <Square /> : <Mic />}
        </button>
        <strong role="status">
          {live
            ? "Say it aloud · tap to finish"
            : phase === "finished"
              ? "Repeat and compare with the model"
              : "Try it aloud"}
        </strong>
        <small>
          Illustrative waveform · no recording, learner replay or scoring
        </small>
        <details>
          <summary>Comparison preview · sample</summary>Reference ·{" "}
          {comparison.word}
          <p>Learner replay and analysis unavailable.</p>
          {comparison.segments.map((x) => (
            <p key={x.sound}>
              {x.sound} · {x.cue}
            </p>
          ))}
        </details>
        {phase === "finished" && (
          <p>
            Listen again.{" "}
            {mode === "Word"
              ? "Did the stressed syllable stand out?"
              : mode === "Sounds"
                ? "Could you feel the contrast?"
                : "Did the main idea stand out?"}
          </p>
        )}
      </section>
      <button
        className="primary"
        onClick={() => {
          set("ready");
          remember({ mode, index: 1 - index });
        }}
      >
        Next example <ArrowRight />
      </button>
    </div>
  );
}
function Tutor() {
  const [q] = useSearchParams(),
    { next } = usePlan();
  const l = lessons.find((x) => x.id === q.get("lesson")) || next;

  if (!q.size)
    return (
      <>
        <div className="stage">
          <Maya state="greeting" />
        </div>
        <h1>Meet Maya</h1>
        <LiveMaya conversation lesson="1.1.1" />
        <Link className="primary" to={"/lesson?id=" + l.id}>
          Attend class · {l.title}
        </Link>
        <p>Your AI tutor preview · scripted, no recording</p>
        <Row
          icon={Mic}
          to={"/tutor?lesson=" + l.id}
          title={l.title}
          sub={l.objective}
          color="lilac"
        />
        <Row
          icon={AudioLines}
          to="/studio"
          title="Pronunciation Studio"
          sub="Slow down and repeat"
        />
        <h2>Choose a conversation</h2>
        {topics.map(([title, prompt], i) => (
          <Row
            key={title}
            to={"/tutor?topic=" + i}
            title={title}
            sub={prompt}
            icon={MessagesSquare}
            color={i % 2 ? "peach" : "mint"}
          />
        ))}
      </>
    );
  const linked = q.has("lesson");
  const [title, prompt, te, answer] =
    topics[linked ? 5 : Number(q.get("topic"))] || topics[0];
  const model = linked ? l.model : answer;
  return (
    <Talk
      follow={linked ? l.questions[1] : undefined}
      title={linked ? l.title : title}
      prompt={linked ? l.questions[0] : prompt}
      model={model}
      te={model === answer ? te : l.te}
      note={linked ? l.hint : ""}
      hint={linked ? l.title : title}
      shopping={!linked && title === "Shopping"}
    />
  );
}
function Talk({
  follow,
  title,
  prompt,
  model,
  te,
  hint,
  note,
  shopping,
}: {
  follow?: string;
  title: string;
  prompt: string;
  model: string;
  te: string;
  hint: string;
  note: string;
  shopping: boolean;
}) {
  const [state, set] = useState<Mood>("greeting"),
    [round, turn] = useState(0),
    [paused, pause] = useState(false);
  const lines = [
    prompt,
    follow ??
      (shopping
        ? "Of course. Do you need anything else?"
        : "Now try asking me a question."),
    follow
      ? "Thank you for practising. Try the same pattern again tomorrow."
      : shopping
        ? "Thank you for shopping with us!"
        : "Good question! Let’s practise again soon.",
  ];
  const replies = [
    model,
    follow
      ? model
      : shopping
        ? "No, thank you. That’s all."
        : "What do you like to do on weekends?",
  ];
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () => {
        if (state === "thinking") {
          turn((n) => n + 1);
          set("speaking");
        } else if (state === "speaking")
          set(round === 2 ? "celebrating" : "encouraging");
        else if (state === "greeting") set("idle");
      },
      state === "thinking" ? 1750 : 2600,
    );
    return () => clearTimeout(timer);
  }, [state, paused, round]);
  const live = state === "listening",
    busy = state === "thinking" || state === "speaking";
  return (
    <div className="focusbox center">
      <div className="between">
        <Link aria-label="Exit conversation" className="quiet" to="/tutor">
          <X />
        </Link>
        <h1>{title}</h1>
        <button
          className="quiet"
          aria-label={paused ? "Resume" : "Pause"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <small>Scripted preview · no microphone access</small>
      <div className="stage">
        <Maya state={paused ? "paused" : state} animated />
        <b role="status">Maya · {paused ? "paused" : state}</b>
      </div>
      <section>
        <strong>{paused ? "Take your time." : lines[round]}</strong>
        {!paused && (
          <>
            <Listen text={lines[round]} label="Replay" />
            <Telugu>
              {
                [
                  te,
                  follow ? te : shopping ? "ఇంకేమైనా కావాలా?" : "నన్ను ఒక ప్రశ్న అడగండి.",
                  shopping ? "ధన్యవాదాలు!" : "మళ్ళీ సాధన చేద్దాం.",
                ][round]
              }
            </Telugu>
          </>
        )}
      </section>
      {paused ? (
        <button className="primary" onClick={() => pause(false)}>
          Resume conversation
        </button>
      ) : (
        <>
          <Wave live={live || state === "speaking"} />
          {round === 2 && !busy ? (
            <button
              className="primary"
              onClick={() => {
                turn(0);
                set("greeting");
              }}
            >
              Repeat <RotateCcw />
            </button>
          ) : (
            <>
              <button
                className="mic"
                disabled={busy}
                aria-label={live ? "Finish turn" : "Start turn"}
                onClick={() => set(live ? "thinking" : "listening")}
              >
                {live ? <Square /> : <Mic />}
              </button>
              <p>
                {live
                  ? "Tap to finish · simulated listening"
                  : busy
                    ? "Scripted response…"
                    : "Tap to rehearse aloud"}
              </p>
            </>
          )}
          {round < 2 && <p>Try saying “{replies[round]}”</p>}
          <Speed />
          <details>
            <summary>Conversation history</summary>
            {lines.slice(0, round + 1).map((x, i) => (
              <div key={x}>
                <p>Maya · {x}</p>
                {i < round && (
                  <p className="hint">You (sample) · {replies[i]}</p>
                )}
              </div>
            ))}
          </details>
          <details>
            <summary>Grammar coach · {hint}</summary>
            {note ||
              (shopping
                ? "“I want bag” → “I’d like a bag, please.” Use an article with a singular countable noun."
                : "“What you like?” → “What do you like?” Use do before you in a simple present question.")}{" "}
            Sample correction only.
          </details>
          <VoicePreview />
          <button
            className="quiet"
            disabled={busy}
            onClick={() => set(state === "recovery" ? "idle" : "recovery")}
          >
            {state === "recovery"
              ? "Connection interrupted · try again"
              : "Preview interruption"}
          </button>
        </>
      )}
    </div>
  );
}
export default function Session({ page }: { page: string }) {
  const { student } = useAccount();
  const [params] = useSearchParams();
  if (page === "studio" && student && !params.has("classic"))
    return <SoundStudio />;
  return page === "studio" ? (
    <Studio />
  ) : page === "tutor" ? (
    <Tutor />
  ) : (
    <LessonView solo={page === "activity"} />
  );
}

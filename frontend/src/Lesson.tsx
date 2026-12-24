import { useAccount } from "./account";
import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Pause,
  Mic,
  Square,
  Languages,
  Check,
  AudioLines,
} from "lucide-react";
import { lessons, type Lesson, type Exercise } from "./course";
import { usePlan } from "./preview";
import { Maya, type Mood } from "./Maya";
import { Listen, Settings, Speed } from "./ui";
import { Board, Foundations, Pantry, Picture } from "./Board";
import {
  dateLabel,
  lessonContext,
  itemFor,
  overdue,
  policy,
  reached,
  standing,
  type Run,
  type Event,
} from "./director";
type Props = { l: Lesson; r: Run; send: (event: Event) => void };
function Support({ l, r, send }: Props) {
  const { prefs } = useContext(Settings);
  const full = r.stage === "Understand" || (r.stage === "Build" && !r.index);
  const partial = r.stage === "Build" && r.index === 1;
  const [open, set] = useState(
    prefs.mode === "Telugu-supported" && (full || partial),
  );
  return (
    <div className="assist">
      <button
        className="quiet"
        aria-expanded={open}
        onClick={() => {
          set(!open);
          if (!open) send({ type: "telugu" });
        }}
      >
        <Languages />
        {open
          ? "Hide Telugu"
          : prefs.mode === "English-focused"
            ? "Show Telugu"
            : "తెలుగు · Telugu"}
      </button>
      {open && (
        <div className="hint">
          <p lang="te">{partial ? l.te.split("।")[0].split(".")[0] : l.te}</p>
          {partial && (
            <details>
              <summary>Full explanation</summary>
              <p lang="te">{l.te}</p>
            </details>
          )}
          <small>Illustrative Telugu · awaiting native review</small>
        </div>
      )}
    </div>
  );
}
function explanation(l: Lesson, a: Exercise) {
  const word = a.accept[0].toLowerCase();
  if (
    l.id === "G5" &&
    ["i ", "we ", "they ", "you "].some((s) =>
      a.prompt.toLowerCase().startsWith(s),
    )
  )
    return "Use the base verb with I, we, they and you.";
  if (l.id === "G10")
    return word.endsWith("ed")
      ? "This regular past form ends in -ed."
      : "Practise the changed verb as a whole word. " + l.rule;
  if (l.id === "G4" && word === "the")
    return "This item is already known. Refer back to it with the.";
  if (l.id === "G7") return l.rule;
  if (l.id === "K1") return l.examples[a.picture ?? 3];
  if (l.id === "G14") return l.rule;
  return l.hint;
}
function Drill({ l, r, send, a }: Props & { a: Exercise }) {
  const [value, set] = useState(""),
    [tokens, pick] = useState<number[]>([]),
    [hint, show] = useState(false);
  const words = a.accept[0].split(" "),
    arrange = a.kind === "Arrange",
    ok = reached(r);
  const answer = arrange ? tokens.map((j) => words[j]).join(" ") : value;
  const [heard, played] = useState(false);
  const check = () => send({ type: "answer", value: answer, heard });
  return (
    <>
      <div className="between">
        <b className="kicker" data-kind={a.kind}>
          {r.repair ? "Targeted practice" : a.kind}
        </b>
        <small>
          {r.stage === "Build"
            ? r.index < 2
              ? "Guided"
              : "Independent"
            : r.stage === "Revision"
              ? "Recall without notes"
              : "Independent check"}
        </small>
      </div>
      <h2 lang={a.kind === "Translate" ? "te" : "en"}>{a.prompt}</h2>
      {a.kind === "Translate" && (
        <p>
          Write this in English. A model is available if your wording differs.
        </p>
      )}
      {a.picture !== undefined && (
        <div
          role="img"
          aria-label={
            [
              "Kitchen appliance with burners",
              "Deep round cooking vessel",
              "Tool for stirring",
              "Sharp cutting tool",
              "Round dish for serving food",
              "Appliance for chilling food",
              "Lidded glass container",
              "Woven carrier",
              "Water outlet",
              "Shallow frying utensil",
            ][a.picture]
          }
        >
          <Picture i={a.picture} />
        </div>
      )}
      {a.audio && (
        <>
          <Listen
            text={a.audio}
            label="Play word"
            onPlayed={() => played(true)}
          />
          <Speed />
          <small>
            Play the reference or open the text alternative. Text-only practice
            cannot establish listening evidence.
          </small>
          <details
            onToggle={(e) => {
              if (e.currentTarget.open) send({ type: "hint" });
            }}
          >
            <summary>Text alternative · counts as help</summary>
            {a.audio}
          </details>
        </>
      )}
      <fieldset disabled={!!r.feedback}>
        {arrange ? (
          <>
            <div className="slots">
              {tokens.map((j, i) => (
                <button
                  key={j}
                  onClick={() => pick(tokens.filter((_, k) => k !== i))}
                >
                  {words[j]}
                </button>
              ))}
            </div>
            <div className="bank">
              {words
                .map((_, i) => (i + Math.ceil(words.length / 2)) % words.length)
                .map((i) => (
                  <button
                    key={i}
                    disabled={tokens.includes(i)}
                    onClick={() => pick([...tokens, i])}
                  >
                    {words[i]}
                  </button>
                ))}
            </div>
            <small>Tap to place a word. Tap again to remove.</small>
          </>
        ) : a.choices ? (
          <div className="choices">
            {a.choices.map((x) => (
              <button key={x} aria-pressed={value === x} onClick={() => set(x)}>
                {x}
              </button>
            ))}
          </div>
        ) : (
          <input
            aria-label="Your answer"
            autoComplete="off"
            placeholder="Your answer"
            value={value}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) check();
            }}
          />
        )}
      </fieldset>
      {!ok && (
        <>
          <div className="between">
            <button
              className="quiet"
              onClick={() => {
                send({ type: "hint" });
                show(true);
              }}
            >
              Get a hint
            </button>
            <Support l={l} r={r} send={send} />
          </div>
          {hint && (
            <div className="hint">
              {l.hint}{" "}
              {a.kind === "Listen"
                ? "Replay at 0.75×."
                : "Start with “" + a.accept[0][0] + "…”"}
            </div>
          )}
        </>
      )}
      {r.feedback ? (
        <div role="status" className={ok ? "good" : "again"}>
          <strong>
            {ok
              ? r.feedback === "model"
                ? "Model reviewed"
                : "Correct"
              : r.feedback === "partial"
                ? "Part of that fits"
                : "Let’s check together"}
          </strong>
          {ok ? (
            <p>
              {a.accept[0]} ·{" "}
              {a.kind === "Listen"
                ? heard
                  ? "Compare the first sound with the other word."
                  : "Text-supported practice only."
                : explanation(l, a)}
            </p>
          ) : (
            <>
              {answer.trim() && (
                <div className="diff">
                  Your answer ·{" "}
                  {answer
                    .split(/\s+/)
                    .map((w, i) =>
                      a.accept.some(
                        (t) =>
                          t.toLowerCase().split(/\s+/)[i] === w.toLowerCase(),
                      ) ? (
                        <span key={i}>{w} </span>
                      ) : (
                        <mark key={i}>{w} </mark>
                      ),
                    )}
                </div>
              )}
              <p>
                {value.toLowerCase() === "visitted"
                  ? "Spelling tip • use a single t before -ed."
                  : explanation(l, a)}
              </p>
              <p>Model · {a.accept[0]}</p>
              {["Build", "Translate", "Correct", "Transform"].includes(
                a.kind,
              ) && (
                <small>
                  Other phrasings may work. This check only recognises listed
                  forms.
                </small>
              )}
              {r.miss >= policy.repair && (
                <>
                  <p>{l.rule}</p>
                  <Foundations l={l} />
                  {r.stage === "Build" &&
                    !r.repair &&
                    !r.remedied &&
                    r.index < policy.core && (
                      <button
                        className="quiet"
                        onClick={() => send({ type: "practice" })}
                      >
                        Try targeted practice
                      </button>
                    )}
                </>
              )}
              {r.miss >= policy.limit && (
                <button
                  className="quiet"
                  onClick={() => send({ type: "model" })}
                >
                  Review model and move on
                </button>
              )}
            </>
          )}
        </div>
      ) : null}
      <button
        className="primary"
        disabled={
          !r.feedback &&
          (!answer.trim() || (!!a.audio && !heard && !r.assisted))
        }
        onClick={() =>
          r.feedback ? send({ type: ok ? "next" : "retry" }) : check()
        }
      >
        {ok ? "Continue" : r.feedback ? "Try again" : "Check answer"}
        <ArrowRight />
      </button>
      {r.stage === "Build" &&
        r.index >= policy.core &&
        r.coreWins >= 2 &&
        !r.feedback && (
          <button className="quiet" onClick={() => send({ type: "optional" })}>
            Skip optional practice
          </button>
        )}
      {!r.feedback && (
        <details
          onToggle={(e) => {
            if (e.currentTarget.open) send({ type: "explain" });
          }}
        >
          <summary>Replay explanation</summary>
          <Board l={l} />
          <Foundations l={l} />
        </details>
      )}
    </>
  );
}
function Speak({ l, r, send }: Props) {
  const [live, set] = useState(false),
    [said, finish] = useState(false);
  const { prefs } = useContext(Settings);
  const guided = r.stage === "Guided speaking",
    prompt = lessonContext(l, r, prefs.mode).prompt;
  return (
    <div className="center">
      <h2>{prompt}</h2>
      <Listen text={prompt} label="Repeat question" />
      {guided && (
        <details>
          <summary>Hint and speaking model</summary>
          {l.hint}
          <p>{l.model}</p>
          <Listen text={l.model} />
        </details>
      )}
      <button
        className="mic"
        aria-label={live ? "Finish speaking" : "Rehearse aloud"}
        onClick={() => {
          if (live) finish(true);
          set(!live);
        }}
      >
        {live ? <Square /> : <Mic />}
      </button>
      <strong>
        {live ? "Speak aloud, then tap to finish" : "Speaking preview"}
      </strong>
      <small>Self-check only · no recording or analysis</small>
      {said && !live && (
        <div className="hint">
          {guided
            ? l.id === "G9"
              ? [
                  "Sample reply · I get up at seven.",
                  "Sample reply · Yes, she works here.",
                ][r.index]
              : "Compare your sentence with the model. " + l.hint
            : "Think back. " +
              l.objective +
              " Could you do that without notes?"}
        </div>
      )}
      {!guided && (
        <details>
          <summary>Review my speaking</summary>Transcript, grammar analysis and
          pronunciation feedback are unavailable in this preview.
        </details>
      )}
      <Support l={l} r={r} send={send} />
      <button
        className="primary"
        disabled={!said || live}
        onClick={() => send({ type: "next" })}
      >
        <Check /> I practised aloud
      </button>
    </div>
  );
}
export function LessonView({ solo }: { solo: boolean }) {
  const { student } = useAccount();
  const [q] = useSearchParams(),
    plan = usePlan();
  const l = lessons.find((x) => x.id === q.get("id")) || plan.next;
  const r = plan.run(l),
    s = r.stage,
    a = itemFor(l, r);
  const send = (event: Event) => {
    plan.send(l, event);
    if (
      ["next", "review", "begin", "practice", "repeat", "optional"].includes(
        event.type,
      )
    )
      window.scrollTo(0, 0);
  };
  const props = { l, r, send };
  if (solo)
    return (
      <div className="focusbox">
        <Link className="quiet" to="/">
          Back home
        </Link>
        <h1>Kitchen flashcards</h1>
        <Pantry />
      </div>
    );
  const speaking = s === "Guided speaking" || s === "Free speaking";
  const mood: Mood = r.paused
    ? "paused"
    : s === "Complete"
      ? "celebrating"
      : r.feedback
        ? reached(r)
          ? "encouraging"
          : "correcting"
        : speaking
          ? "listening"
          : s === "Introduction"
            ? "greeting"
            : s === "Understand"
              ? "explaining"
              : "idle";
  const progress = [
    "Introduction",
    "Understand",
    "Build",
    "Guided speaking",
    "Free speaking",
    "Assessment",
    "Complete",
  ].indexOf(s);
  const size =
    s === "Revision" && l.id === "K1"
      ? l.returns.length
      : s === "Build"
        ? l.drills.length
        : s === "Assessment"
          ? l.check.length
          : s === "Guided speaking"
            ? l.questions.length
            : 1;
  return (
    <div className="classroom" data-scene={r.paused ? "Paused" : s}>
      <div className="between">
        <Link className="quiet" to="/journey">
          ← Journey
        </Link>
        <b>{l.title}</b>
        {!r.paused && s !== "Complete" && (
          <button
            className="quiet"
            aria-label="Pause"
            onClick={() => send({ type: "pause" })}
          >
            <Pause />
          </button>
        )}
      </div>
      <progress
        max={6}
        value={progress < 0 ? 6 : progress}
        aria-label="Lesson progress"
      />
      <div className={"classgrid " + (speaking ? "oral" : "")}>
        <aside className="faculty">
          <Maya state={mood} animated />
          <div>
            <b>Maya</b>
            <small>Scripted teacher</small>
            <p>
              {r.paused
                ? "Take your time."
                : s === "Complete"
                  ? "Let’s revisit this in your next review."
                  : s === "Understand"
                    ? "Watch the pattern, then try it aloud."
                    : speaking
                      ? "Say it in your own voice."
                      : r.feedback && !reached(r)
                        ? "Let’s try a different approach."
                        : s === "Assessment"
                          ? "Try this one independently."
                          : s === "Revision"
                            ? "What do you remember?"
                            : s === "Introduction"
                              ? "Ready? Let’s work through this together."
                              : r.feedback
                                ? "That’s it. Say the sentence aloud."
                                : l.objective}
            </p>
          </div>
        </aside>
        <article key={[s, r.index, r.repair, r.paused].join("-")}>
          <div className="between">
            <h1>{r.paused ? "Paused" : s}</h1>
            {size > 1 && (
              <small>
                {r.index + 1} / {size}
              </small>
            )}
          </div>
          {r.paused ? (
            <>
              <p>
                Resume this activity whenever you’re ready. Unsubmitted answers
                stay private and are cleared.
              </p>
              <button
                className="primary"
                onClick={() => send({ type: "resume" })}
              >
                Resume
              </button>
            </>
          ) : s === "Introduction" ? (
            <>
              <h2>{l.objective}</h2>
              <p>
                Let’s start with a pattern, build your own sentences and then
                talk. Finish with a short independent check.
              </p>
              <Foundations l={l} />
              <Listen text={l.objective} label="Hear today’s goal" />
              <button
                className="primary"
                onClick={() => send({ type: "begin" })}
              >
                Begin class <ArrowRight />
              </button>
            </>
          ) : s === "Understand" ? (
            <>
              <Board l={l} />
              <Support {...props} />
              <button
                className="primary"
                onClick={() => send({ type: "next" })}
              >
                Start practice <ArrowRight />
              </button>
            </>
          ) : speaking ? (
            <Speak {...props} />
          ) : a ? (
            <Drill {...props} a={a} />
          ) : (
            <>
              <h2>Class complete</h2>
              <p>{l.objective}</p>
              <div className="good">
                <strong>
                  {r.check}/{l.check.length} independent checks
                </strong>
                {standing(l, r, student?.day)} · written or listening practice
                only
              </div>
              <p>
                {r.attempts} attempts · {r.independent} independent correct ·{" "}
                {r.review} reviews complete
              </p>
              <p>
                {overdue(r, student?.day)
                  ? "Review due now"
                  : r.due
                    ? "Next review · " + dateLabel(r.due)
                    : "Review sequence complete"}
              </p>
              {overdue(r, student?.day) ? (
                <button
                  className="primary"
                  onClick={() => send({ type: "review" })}
                >
                  Start revision
                </button>
              ) : (
                <Link className="primary" to="/journey">
                  See journey
                </Link>
              )}
              <button
                className="quiet"
                onClick={() => send({ type: "repeat" })}
              >
                Repeat lesson
              </button>
            </>
          )}
          <Link className="quiet" to="/studio">
            <AudioLines /> Pronunciation Studio
          </Link>
          <Link to="/notebook" className="quiet">
            My English Notebook
          </Link>
        </article>
      </div>
    </div>
  );
}

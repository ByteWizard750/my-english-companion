import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import {
  AudioLines,
  HeartHandshake,
  ArrowRight,
  BookOpen,
  MessagesSquare,
  Clock,
  Layers,
  ChevronRight,
  Check,
  CalendarDays,
} from "lucide-react";
import { Settings, Dialog, Row, Assistance, Speed } from "./ui";
import { Maya } from "./Maya";
import { units, lessons, levels, topics, type Lesson } from "./course";
import { usePlan } from "./preview";
import { dateLabel, standing, overdue, today, type Run } from "./director";
export const href = (l: Lesson) => "/lesson?id=" + l.id;
function Review({ l, r }: { l: Lesson; r: Run }) {
  return (
    <Row
      icon={CalendarDays}
      title={l.title}
      sub={
        overdue(r)
          ? (r.due < today() ? "Overdue · " : "Due today · ") + dateLabel(r.due)
          : "Review " + (r.review + 1) + " · " + dateLabel(r.due)
      }
      to={href(l)}
      color="sun"
    />
  );
}
export function Home() {
  const { next: l, run, due } = usePlan();
  const completed = lessons.filter((x) => run(x).origin).length;
  return (
    <>
      <div className="between">
        <h1>Today’s class</h1>
        <small>Local preview</small>
      </div>
      <div className="academy">
        <div className="lessoncopy">
          <b className="eyeline">
            Unit {l.unit} / {levels[Number(l.unit[0]) - 1]}
          </b>
          <h2>{l.title}</h2>
          <p>{l.objective}</p>
          <small>{run(l).stage} · 10–15 min</small>
        </div>
        <Maya state="greeting" />
        <Link className="primary" to={href(l)}>
          {run(l).stage === "Complete" ? "Review class" : "Continue learning"}
          <ArrowRight />
        </Link>
      </div>
      <div className="between">
        <b>{completed} of 8 classes complete</b>
        <Link className="quiet" to="/journey">
          View journey <ChevronRight />
        </Link>
      </div>
      <progress value={completed} max={8} aria-label="Classes" />
      <h2>Revision</h2>
      {due.length ? (
        due.map((x) => <Review key={x.id} l={x} r={run(x)} />)
      ) : (
        <div className="line">
          <Clock />
          <p>
            Nothing due today.{" "}
            {completed
              ? "See upcoming reviews in Progress."
              : "Your first review is the day after class."}
          </p>
        </div>
      )}
      <h2>Speaking practice</h2>
      <Row
        to="/studio"
        title="Pronunciation Studio"
        sub="Listen, compare and repeat"
        icon={AudioLines}
      />
      <Row
        to={"/tutor?lesson=" + l.id}
        title="Talk to Maya"
        sub={l.questions[0]}
        icon={MessagesSquare}
        color="peach"
      />
      <Row
        to="/activity"
        title="Kitchen vocabulary"
        sub="Ten illustrated flashcards"
        icon={Layers}
      />
    </>
  );
}
export function Journey() {
  const { next, run } = usePlan();
  const [list, set] = useState(false),
    [level, select] = useState(Number(next.unit[0]));
  return (
    <>
      <div className="between">
        <h1>Journey</h1>
        <button className="quiet" onClick={() => set(!list)}>
          {list ? "Path view" : "List view"}
        </button>
      </div>
      <p>Choose any available class. Prerequisites are recommendations.</p>
      <div className="choices">
        {levels.map((name, i) => (
          <button
            key={name}
            aria-pressed={i + 1 === level}
            onClick={() => select(i + 1)}
          >
            Level {i + 1}
          </button>
        ))}
      </div>
      <h2>{levels[level - 1]}</h2>
      <div className={list ? "outlineList" : "syllabus"}>
        {units
          .filter((u) => u.id.startsWith(level + "."))
          .map((u) => (
            <section key={u.id}>
              <b className="kicker">Unit {u.id}</b>
              <h2>{u.title}</h2>
              <small>
                {u.domain} · {u.sound}
              </small>
              {lessons
                .filter((l) => l.unit === u.id)
                .map((l) => (
                  <Link
                    className={"courseLink " + (next === l ? "now" : "")}
                    to={href(l)}
                    key={l.id}
                  >
                    <span>{run(l).origin ? <Check /> : l.id}</span>
                    <div>
                      <strong>{l.title}</strong>
                      <small>{l.objective}</small>
                      <b>
                        {next === l ? "Current · " : ""}
                        {standing(l, run(l)) === "Not started"
                          ? "Available"
                          : standing(l, run(l))}{" "}
                        · {l.check.length} checks
                      </b>
                      {!!run(l).due && (
                        <small>Review · {dateLabel(run(l).due)}</small>
                      )}
                    </div>
                    <ChevronRight />
                  </Link>
                ))}
              {topics
                .filter(
                  (t) =>
                    u.grammar.includes(t.id) &&
                    !lessons.some((l) => l.id === t.id),
                )
                .map((t) => (
                  <details key={t.id}>
                    <summary>
                      {t.id} · {t.title} · Planned
                    </summary>
                    {t.objective}
                    <small>
                      Prerequisites · {t.requires.join(", ") || "None"}
                    </small>
                  </details>
                ))}
              {u.id.endsWith(".6") && (
                <p>Level milestone · speaking capstone planned</p>
              )}
            </section>
          ))}
      </div>
      <Row
        to="/studio"
        title="Pronunciation Studio"
        icon={AudioLines}
        sub="Practise sounds between classes"
      />
    </>
  );
}
export function Progress() {
  const { run } = usePlan();
  const all = lessons.map(run);
  const sum = (
    k: "correct" | "attempts" | "independent" | "hints" | "help" | "review",
  ) => all.reduce((n, x) => n + x[k], 0);
  const completed = all.filter((x) => x.origin).length;
  return (
    <>
      <h1>Learning evidence</h1>
      <p>Local preview · {completed}/8 classes complete</p>
      <progress max={8} value={completed} aria-label="Classes complete" />
      <div className="stats">
        {Object.entries({
          Attempts: sum("attempts"),
          Correct: sum("correct"),
          "Incorrect or partial": sum("attempts") - sum("correct"),
          "Independent correct": sum("independent"),
          Hints: sum("hints"),
          "Telugu requests": sum("help"),
          Reviews: sum("review"),
        }).map(([name, n]) => (
          <div key={name}>
            <strong>{n}</strong>
            <small>{name}</small>
          </div>
        ))}
      </div>
      <h2>Skills and reviews</h2>
      <p>
        Checks count first-try answers without hints. Spoken practice is
        self-confirmed. Mastery is provisional and limited to these exercises.
      </p>
      {lessons.map((l) => (
        <section key={l.id}>
          <Link className="line" to={href(l)}>
            <BookOpen />
            <strong>{l.title}</strong>
          </Link>
          <p>
            {standing(l, run(l))} · {run(l).stage}
          </p>
          {!!run(l).origin && (
            <small>
              {run(l).check}/{l.check.length} independent checks ·{" "}
              {run(l).retained} independent reviews
            </small>
          )}
          {!!run(l).due && <Review l={l} r={run(l)} />}
        </section>
      ))}
    </>
  );
}
export function Profile() {
  const { prefs, update } = useContext(Settings),
    { reset } = usePlan(),
    [ask, set] = useState(false);
  return (
    <>
      <h1>Profile</h1>
      <p>Local preview · no account</p>
      <section>
        <h2>Language assistance</h2>
        <Assistance />
        <Speed />
      </section>
      <section>
        <h2>Reading comfort</h2>
        {(["large", "reduced"] as const).map((k) => (
          <label key={k}>
            <input
              type="checkbox"
              checked={prefs[k]}
              onChange={() => update({ [k]: !prefs[k] })}
            />
            {k === "large" ? "Larger text" : "Reduce motion"}
          </label>
        ))}
      </section>
      <Row
        to="/welcome"
        icon={HeartHandshake}
        title="Meet Maya"
        sub="Welcome & connection check"
      />
      <section>
        <h2>Privacy</h2>
        <p>
          Display preferences, lesson position, review dates and preview counts
          stay on this device. No voice capture or saved answers.
        </p>
        <button className="quiet" onClick={() => set(true)}>
          Reset preview progress
        </button>
      </section>
      {ask && (
        <Dialog title="Clear all preview progress?" close={() => set(false)}>
          <button
            className="primary"
            onClick={() => {
              reset();
              set(false);
            }}
          >
            Clear progress
          </button>
        </Dialog>
      )}
    </>
  );
}

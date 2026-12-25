import { lazy } from "react";
const Compass = lazy(() =>
  import("./Academy").then((m) => ({ default: m.Compass })),
);
import { useAccount, Setup } from "./account";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { DailyQuizCard } from "./DailyQuiz";
import "./mayaClass.css";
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
  const { student } = useAccount();
  return (
    <Row
      icon={CalendarDays}
      title={l.title}
      sub={
        overdue(r, student?.day)
          ? (r.due < (student?.day ?? today())
              ? "Overdue · "
              : "Due today · ") + dateLabel(r.due)
          : "Review " + (r.review + 1) + " · " + dateLabel(r.due)
      }
      to={href(l)}
      color="sun"
    />
  );
}
function Recent({ limit }: { limit: number }) {
  const { student } = useAccount();
  if (!student?.history.length) return null;
  return (
    <div>
      <strong>Recent learning</strong>
      {student.history.slice(0, limit).map((event, i) => (
        <small key={i}>
          {new Date(event.created).toLocaleDateString("en-IN", {
            timeZone: student.profile.zone,
            day: "numeric",
            month: "short",
          })}{" "}
          · {lessons.find((x) => x.id === event.progress__lesson)?.title} ·{" "}
          {event.action === "classComplete"
            ? "Class completed"
            : event.independent
              ? "Independent recall"
              : "Review completed with practice"}
        </small>
      ))}
    </div>
  );
}
export function Home() {
  const { student } = useAccount();
  const { next: l, run, due } = usePlan();
  const completed = lessons.filter((x) => run(x).origin).length;
  return (
    <>
      <div className="between">
        <h1>{student ? "Hello, " + student.profile.name : "Today’s class"}</h1>
        <small>
          {student ? student.profile.minutes + " min today" : "Local preview"}
        </small>
      </div>
      {student ? (
        <>
          <section className="mcHomeHero">
            <Maya animated state="greeting" />
            <h1>Good to see you, {student.profile.name}</h1>
            <p>Today · {student.profile.minutes} minutes · Simple Past</p>
            <Link className="mcStartBtn" to="/maya">
              Start with Maya →
            </Link>
          </section>
          <div className="mcQuickGrid">
            <Link className="mcQuickCard" to="/tutor">
              <span>Live voice call</span>
              <small>Talk freely with Maya</small>
            </Link>
            <Link className="mcQuickCard" to="/quiz">
              <span>Daily quiz</span>
              <small>5 quick questions</small>
            </Link>
            <Link className="mcQuickCard" to="/studio">
              <span>Sound Studio</span>
              <small>20 pronunciation topics</small>
            </Link>
            <Link className="mcQuickCard" to="/journey">
              <span>Course map</span>
              <small>All units &amp; Notebook</small>
            </Link>
          </div>
          <DailyQuizCard />
          <Compass />
          <details>
            <summary>Earlier practice · {l.title}</summary>
            <p>{l.objective}</p>
            <Link className="quiet" to={href(l)}>
              {run(l).stage === "Complete"
                ? "Review class"
                : "Continue learning"}
            </Link>
          </details>
        </>
      ) : (
        <>
          {" "}
          <div
            className="academy"
            style={{
              backgroundImage:
                "linear-gradient(90deg,#241738 0%,#291846db 42%,#331b4611 78%),url(/studio/view" +
                (Number(l.unit[0]) - 1) +
                ".webp)",
            }}
          >
            {" "}
            <div className="teacherTag">Maya · scripted guide</div>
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
              {run(l).stage === "Complete"
                ? "Review class"
                : "Continue learning"}
              <ArrowRight />
            </Link>
          </div>
          <div className="between">
            <Link className="quiet" to="/course">
              Course map
            </Link>
            <Link to="/notebook" className="quiet">
              Notebook
            </Link>
          </div>
        </>
      )}{" "}
      <div className="between">
        <b>{completed} of 8 classes complete</b>
        <Link className="quiet" to="/journey">
          View journey <ChevronRight />
        </Link>
      </div>
      <progress value={completed} max={8} aria-label="Classes" />
      {student && (
        <section>
          <Recent limit={1} />
          <strong>Today’s plan</strong>
          <p>
            {student.profile.minutes <= 10
              ? "Work through one stage"
              : "Study the rule and practise aloud"}{" "}
            · {student.profile.goals.join(" · ")}
          </p>
          {student.plan.gaps.length > 0 && (
            <small>Placement practice · {student.plan.gaps.join(", ")}</small>
          )}
          {student.plan.upcoming.length > 0 && (
            <small>
              Coming up ·{" "}
              {student.plan.upcoming
                .map((id) => lessons.find((x) => x.id === id)?.title)
                .join(" and ")}
            </small>
          )}
        </section>
      )}
      <h2>Revision</h2>
      <Link className="quiet" to="/notebook">
        Review notes
      </Link>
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
  const { student } = useAccount();
  const { next, run } = usePlan();
  const [list, set] = useState(false),
    [level, select] = useState(Number(next.unit[0]));
  return (
    <>
      <div className="between">
        <h1>Journey</h1>
        <Link className="quiet" to="/course">
          Course map
        </Link>
        <button className="quiet" onClick={() => set(!list)}>
          {list ? "Path view" : "List view"}
        </button>
      </div>
      {student && (
        <section>
          <strong>
            Suggested start ·{" "}
            {lessons.find((x) => x.id === student.plan.recommended)?.title}
          </strong>
          {student.plan.prerequisites.map((id) => (
            <small key={id}>
              Review · {topics.find((x) => x.id === id)?.title}
            </small>
          ))}
        </section>
      )}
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
      {list ? (
        <h2>{levels[level - 1]}</h2>
      ) : (
        <div className="atlas">
          <div
            className="panorama"
            style={{
              backgroundImage:
                "linear-gradient(0deg,#211537e8,transparent 85%),url(/studio/view" +
                (level - 1) +
                ".webp)",
            }}
          >
            <small>
              CHAPTER 0{level} ·{" "}
              {level > 2 ? (
                "Planned curriculum"
              ) : (
                <>
                  {" "}
                  {
                    lessons.filter(
                      (l) => l.unit.startsWith(level + ".") && run(l).origin,
                    ).length
                  }{" "}
                  /{" "}
                  {lessons.filter((l) => l.unit.startsWith(level + ".")).length}{" "}
                  playable classes completed
                </>
              )}
            </small>
            <h2>{levels[level - 1]}</h2>
          </div>
          <div className="trail">
            <svg aria-hidden viewBox="0 0 300 264" preserveAspectRatio="none">
              <path
                d="M50 44 H250 Q295 44 295 88 T250 132 H50"
                fill="none"
                stroke="#b29ec1"
                strokeWidth="3"
                strokeDasharray="5 5"
              />
            </svg>
            {units
              .filter((u) => u.id.startsWith(level + "."))
              .map((u, i) => {
                const playable = lessons.filter((l) => l.unit === u.id),
                  done =
                    playable.length > 0 && playable.every((l) => run(l).origin),
                  current = u.id === next.unit;
                return (
                  <a
                    key={u.id}
                    href={"#unit" + u.id}
                    className={current ? "here" : done ? "finished" : ""}
                    style={{
                      gridColumn: i < 3 ? i + 1 : 6 - i,
                      gridRow: i < 3 ? 1 : 2,
                    }}
                  >
                    <b>{done ? <Check /> : u.id}</b>
                    <small>
                      {playable.some((l) => overdue(run(l), student?.day))
                        ? "Review due"
                        : current
                          ? "Continue"
                          : done
                            ? "Complete"
                            : playable.length
                              ? "Explore"
                              : i === 5
                                ? "Capstone · planned"
                                : "Planned"}
                    </small>
                    <span className="sr-only">{u.title}</span>
                  </a>
                );
              })}
          </div>
        </div>
      )}

      <div className={list ? "outlineList" : "syllabus"}>
        {units
          .filter((u) => u.id.startsWith(level + "."))
          .map((u) => (
            <section key={u.id} tabIndex={-1} id={"unit" + u.id}>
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
                    <span>{run(l).origin ? <Check /> : <BookOpen />}</span>
                    <div>
                      <strong>{l.title}</strong>
                      <small>{l.objective}</small>
                      <b>
                        {next === l ? "Current · " : ""}
                        {standing(l, run(l), student?.day) === "Not started"
                          ? "Available"
                          : standing(l, run(l), student?.day)}{" "}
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
                    <summary>{t.title} · Planned</summary>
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
  const { student } = useAccount();
  const { run } = usePlan();
  const all = lessons.map(run);
  const sum = (
    k: "correct" | "attempts" | "independent" | "hints" | "help" | "review",
  ) => all.reduce((n, x) => n + x[k], 0);
  const completed = all.filter((x) => x.origin).length;
  return (
    <>
      <h1>Learning evidence</h1>
      {student && (
        <>
          <Compass summary />
          <h2>Earlier practice</h2>
        </>
      )}
      <div className="story">
        <div
          className="orbit"
          style={{
            background:
              "conic-gradient(#ffd793 " + completed * 45 + "deg,#ffffff47 0)",
          }}
        >
          <b>{completed}/8</b>
        </div>
        <div>
          <h2>
            {completed === 8
              ? "All eight classes explored"
              : completed
                ? "Your story so far"
                : "Your first chapter"}
          </h2>
          <p>
            {sum("attempts")
              ? sum("independent") +
                " independent answers across " +
                sum("attempts") +
                " attempts. " +
                (sum("review")
                  ? sum("review") + " reviews completed."
                  : "Come back for spaced recall.")
              : "Complete a practice activity to see your evidence here."}
          </p>
          <Link className="quiet" to="/journey">
            Explore your journey <ArrowRight />
          </Link>
        </div>
      </div>
      <p>
        {student ? "Your progress" : "Local preview"} · {completed}/8 classes
        complete
      </p>
      <progress max={8} value={completed} aria-label="Classes complete" />
      <details>
        <summary>Practice breakdown</summary>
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
      </details>
      <Recent limit={8} />
      <h2>Skills and reviews</h2>
      <p>
        Checks count first-try answers without hints. Spoken practice is
        self-confirmed. Mastery is provisional and limited to these exercises.
        {student &&
          " Listening choices are practice only. The server cannot verify device playback."}
      </p>
      {lessons.map((l) => (
        <section key={l.id}>
          <Link className="line" to={href(l)}>
            <BookOpen />
            <strong>{l.title}</strong>
          </Link>
          <p>
            {standing(l, run(l), student?.day)} · {run(l).stage}
          </p>
          {!!run(l).origin && (
            <small>
              {run(l).check}/{l.check.length} independent checks ·{" "}
              {run(l).retained} independent reviews
            </small>
          )}
          {!!run(l).origin && student && (
            <p>
              {l.id === "VW"
                ? "Listen to a pair, then compare the initial sounds aloud."
                : run(l).check < (l.id === "K1" ? 8 : 7)
                  ? "Repeat the class to practise without hints."
                  : run(l).retained < 3
                    ? "Try the next scheduled review without notes."
                    : "Use this pattern in a new conversation."}
            </p>
          )}
          {!!run(l).due && <Review l={l} r={run(l)} />}
        </section>
      ))}
    </>
  );
}
export function Profile() {
  const { student, exit } = useAccount();
  const { prefs, update } = useContext(Settings),
    { reset } = usePlan(),
    [ask, set] = useState(false);
  return (
    <>
      <h1>Profile</h1>
      <div className="ribbon">
        <b>{student?.profile.name || "Local preview"}</b>
        <span>
          {student
            ? student.profile.minutes +
              " minutes a day · " +
              student.profile.teaching
            : "Preferences on this device"}
        </span>
      </div>
      {student ? (
        <>
          <button className="quiet" onClick={exit}>
            Sign out
          </button>
          <details className="identity">
            <summary>Learning profile · {student.profile.name}</summary>
            <Setup learner={student} />
          </details>
        </>
      ) : (
        <>
          <p>Local preview · no account</p>
          <button className="quiet" onClick={exit}>
            Return to sign in
          </button>
        </>
      )}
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
        {student ? (
          <p>
            Class progress and profile are saved to your account. No microphone
            recordings or typed lesson answers are retained. Contact your family
            administrator for export or deletion.
          </p>
        ) : (
          <>
            <p>
              Display preferences, lesson position, review dates and preview
              counts stay on this device. No voice capture or saved answers.
            </p>
            <button className="quiet" onClick={() => set(true)}>
              Reset preview progress
            </button>
          </>
        )}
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

import { SoundReview } from "./SoundStudio";
import { course } from "./soundCourse";
import { LiveMaya } from "./LiveMaya";
import house from "./home-v4.json";
import { RoomScene } from "./RoomScene";
import { useContext, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Check,
  Mic,
  BookOpen,
  AudioLines,
} from "lucide-react";
import data from "./v4.json";
import { useAccount } from "./account";
import { Maya, type Mood } from "./Maya";
import { Voice } from "./Voice";
import { Settings } from "./ui";
import { dateLabel } from "./director";
import { Morning } from "./Board";
type Item = { q: string; a: string[]; options?: string[] };
type Word = {
  term: string;
  chunk: string;
  meaning: string;
  te: string;
  examples: string[];
  kind: string;
};
type Text = {
  say: string;
  model: string;
  forms: string[];
  rule: string;
  error: string;
  te: string;
  task: string;
  items: Item[];
  words?: Word[];
  sounds: string[];
};
type State = {
  stage: string;
  index: number;
  feedback: string;
  score: number;
  errors: number;
  assisted: boolean;
  spoken: boolean;
  due: number;
  completed: boolean;
  attempts: number;
  independent: number;
  retained: number;
  review: number;
  misses: number[];
};
export type Snapshot = {
  saved: string[];
  work: Record<string, State>;
  latest: string | null;
};
import { continuation } from "./continuation";
const book: Record<string, Text> = { ...data.lessons, ...house };
// Keep the migration source immutable while correcting the displayed note.
book["1.1.1"] = {
  ...book["1.1.1"],
  rule: book["1.1.1"].rule.replace(
    "I takes am. You takes are",
    "Use am with I and are with you",
  ),
};
const units = data.units,
  all = units.flatMap((u) => u.sequence),
  available = all.filter((l) => book[l.id]);
const unitOf = (k: string) => units.find((u) => k.startsWith(u.id + "."))!;
const label = (k: string) => all.find((l) => l.id === k)?.title;
const art = (i: number) => ({
  backgroundImage:
    "linear-gradient(0deg,#211537ed,transparent 95%),url(/studio/view" +
    (i % 4) +
    ".webp)",
});
const note = (id: string) => "/notebook?id=" + id,
  study = (id: string) => "/class?id=" + id,
  overview = (id: string) => "/unit?id=" + id;
function useCourse() {
  const { student, write } = useAccount();
  const { saved, work, latest } = student?.academy ?? {
    saved: [],
    work: {},
    latest: null,
  };
  const day = student?.day ?? 0;
  const due = available.filter((l) => work[l.id]?.due && work[l.id].due <= day);
  const active = latest && work[latest]?.stage !== "done" ? latest : null;
  const start =
    student?.current === "G5" &&
    student.placement.order === true &&
    student.placement.routine === true
      ? "1.3.1"
      : student?.current === "VW"
        ? "1.2.1"
        : "1.1.1";
  const next =
    active ?? due[0]?.id ?? continuation(available, work, latest, start);
  const completed = available.filter((l) => work[l.id]?.completed);
  return { student, write, saved, work, latest, day, due, next, completed };
}
export function Compass({ summary = false }: { summary?: boolean }) {
  const { student, work, next, due, completed } = useCourse();
  const count = units.filter((u) =>
    u.sequence.every((l) => work[l.id]?.completed),
  ).length;
  return (
    <div className="compass">
      <SoundReview all={summary} />
      {summary ? (
        <>
          <div className="panorama" style={art(count)}>
            <small>MY COURSE · {count} units finished</small>
            <h2>
              {completed.length
                ? completed.length + " lessons completed"
                : "Start your first chapter"}
            </h2>
          </div>
          {completed.map((l) => (
            <details key={l.id}>
              <summary>
                {l.title} · {work[l.id].score}/6 unaided checks
              </summary>
              <p>
                {work[l.id].spoken
                  ? "Speaking rehearsed · self-confirmed."
                  : ""}{" "}
                {work[l.id].retained} unaided recalls in {work[l.id].review}{" "}
                reviews.{" "}
                {work[l.id].misses.length
                  ? "Revisit the examples you found tricky."
                  : "Keep practising in new situations."}
              </p>
              <Link className="quiet" to={note(l.id)}>
                Revisit notes
              </Link>
            </details>
          ))}
          <p>
            {due.length} due for recall ·{" "}
            {completed.filter((l) => work[l.id].score < 4).length} completed
            lessons with fewer than four independent checks.
          </p>
        </>
      ) : student ? (
        <div
          className="academy"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#271536ee 0%,#30174fb8 49%,transparent 80%),url(/studio/view0.webp)",
          }}
        >
          <div className="lessoncopy">
            <b className="eyeline">
              {next ? unitOf(next).title : "Course practice"}
            </b>
            <h2>{next ? label(next) : "Time to revisit"}</h2>
            <p>{next ? book[next].say : "Choose a topic in your Notebook."}</p>
          </div>
          <Maya animated state="greeting" />
          <Link className="primary" to={next ? study(next) : "/notebook"}>
            {next && work[next]?.due
              ? "Review with Maya"
              : next && work[next]
                ? "Resume course"
                : "Start course"}
            <ArrowRight />
          </Link>
        </div>
      ) : null}
      {summary && next && (
        <Link className="primary" to={study(next)}>
          Next · {label(next)}
        </Link>
      )}
      <div className="between">
        <Link className="quiet" to="/course">
          Course map
        </Link>
        <Link className="quiet" to="/notebook">
          <BookOpen />
          Notebook
        </Link>
      </div>
      {student && !summary && (
        <>
          <small>
            {completed.length} of {available.length} available course lessons ·{" "}
            {student.profile.minutes} minutes today
          </small>
          <progress
            aria-label="Course lessons"
            max={available.length}
            value={completed.length}
          />
        </>
      )}
      {due.map((x) => (
        <Link key={x.id} className="quiet" to={study(x.id)}>
          Review due · {x.title}
        </Link>
      ))}
    </div>
  );
}
function Save({ id, target = id }: { id: string; target?: string }) {
  const { student, saved, write } = useCourse();
  const on = saved.includes(target);
  return student ? (
    <button
      className="quiet"
      aria-pressed={on}
      onClick={() =>
        write("academy", { lesson: id, type: "bookmark", target, saved: !on })
      }
    >
      <Bookmark fill={on ? "currentColor" : "none"} />
      {on ? "Saved" : "Save"}
    </button>
  ) : (
    <small>Sign in to save</small>
  );
}
function MapView() {
  const { work, next, due, student } = useCourse();
  const [level, pick] = useState(Number(next?.[0] || 1)),
    [list, set] = useState(false);
  return (
    <>
      <div className="between">
        <h1>Your course</h1>
        <Link className="quiet" to="/studio">
          Open Pronunciation Studio
        </Link>
        <SoundReview />
        <button className="quiet" onClick={() => set(!list)}>
          {list ? "Illustrated path" : "List view"}
        </button>
      </div>
      <div className="between">
        <Link className="quiet" to="/notebook">
          My English Notebook
        </Link>
        <Link className="quiet" to="/journey?classic=1">
          Earlier classes
        </Link>
      </div>
      {next && (
        <Link className="primary" to={study(next)}>
          Next · {label(next)}
          <ArrowRight />
        </Link>
      )}
      {!student && (
        <p>Preview course notes and practice. Sign in for assessed classes.</p>
      )}
      <div className="choices">
        {data.levels.map((l, i) => (
          <button
            key={l}
            onClick={() => pick(i + 1)}
            aria-pressed={i + 1 === level}
          >
            Level {i + 1}
          </button>
        ))}
      </div>
      <h2>{data.levels[level - 1]}</h2>
      <div className={list ? "bookList" : "expedition"}>
        {units
          .filter((u) => u.id.startsWith(level + "."))
          .map((u, i) => {
            const done = u.sequence.filter((l) => work[l.id]?.completed).length;
            const live = !!book[u.sequence[0].id];
            return (
              <Link
                key={u.id}
                to={overview(u.id)}
                style={list ? {} : art(i + level - 1)}
                className={next?.startsWith(u.id + ".") ? "selected" : ""}
              >
                <b>
                  Unit {u.id} ·{" "}
                  {live
                    ? done === u.sequence.length
                      ? "Completed"
                      : done + " / " + u.sequence.length
                    : "Planned"}{" "}
                  {due.some((l) => l.id.startsWith(u.id + "."))
                    ? " · Review due"
                    : ""}
                </b>
                <h2>{u.title}</h2>
                <span>I can {u.goal}.</span>
                {live && (
                  <div className="beads">
                    {u.sequence.map((l) => (
                      <span
                        key={l.id}
                        className={next === l.id ? "beacon" : ""}
                      >
                        {work[l.id]?.completed ? (
                          <Check size={16} />
                        ) : (
                          l.id.split(".")[2]
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            );
          })}
      </div>
    </>
  );
}
function Unit({ id }: { id: string }) {
  const u = units.find((x) => x.id === id);
  const { work, student } = useCourse();
  if (!u) return <MapView />;
  const live = !!book[u.sequence[0].id],
    done = u.sequence.filter((l) => work[l.id]?.completed).length;
  const next =
    u.sequence[
      done === u.sequence.length
        ? 0
        : u.sequence.findIndex((x) => !work[x.id]?.completed)
    ];
  const after = units[units.indexOf(u) + 1];
  return (
    <>
      <Link to="/course" className="quiet">
        ← Your course
      </Link>
      <div className="panorama" style={art(units.indexOf(u))}>
        <small>
          Unit {u.id} ·{" "}
          {live ? done + " / " + u.sequence.length + " lessons" : "Planned"}
        </small>
        <h1>{u.title}</h1>
      </div>
      <h2>I can {u.goal}.</h2>
      <p>
        {u.sequence.reduce((a, x) => a + Number(x.minutes), 0)} min curriculum
        estimate · {u.speak}
      </p>
      {u.prior !== "—" && <p>Preparation · {u.prior}</p>}
      {live && (
        <>
          <progress
            max={u.sequence.length}
            value={done}
            aria-label="Unit lessons"
          />
          {done === u.sequence.length ? (
            <div className="good">
              <strong>Unit completed</strong>
              <p>Keep your skills fresh with delayed reviews.</p>
              {after && book[after.sequence[0].id] && (
                <Link className="quiet" to={overview(after.id)}>
                  Next unit · {after.title}
                </Link>
              )}
            </div>
          ) : (
            <Link className="primary" to={study(next.id)}>
              Continue · {next.title}
            </Link>
          )}
          <Link className="quiet" to={"/notebook?unit=" + id}>
            Unit notes
          </Link>
        </>
      )}
      {u.sequence.map((l, i) => (
        <section key={l.id}>
          <b>
            {i === u.sequence.length - 1 ? "Unit check" : "Lesson " + (i + 1)} ·{" "}
            {l.minutes} min
          </b>
          <h2>{l.title}</h2>
          <p>{book[l.id]?.task ?? l.detail}</p>
          {book[l.id] && (
            <div className="between">
              <Link className="quiet" to={study(l.id)}>
                {work[l.id]?.completed
                  ? "Completed · review"
                  : student
                    ? "Open lesson"
                    : "Preview lesson"}
              </Link>
              <Link className="quiet" to={note(l.id)}>
                Notes
              </Link>
            </div>
          )}
        </section>
      ))}
    </>
  );
}
function Transform({ text }: { text: Text }) {
  const [i, set] = useState(0);
  return (
    <div className="blackboard">
      <div className="timeline">
        {["Statement", "Negative", "Question"].map((x, j) => (
          <button key={x} aria-pressed={i === j} onClick={() => set(j)}>
            {x}
          </button>
        ))}
      </div>
      <div className="blocks" key={i} aria-live="polite">
        {text.forms[i].split(" ").map((s, j) => (
          <div key={j}>{s}</div>
        ))}
      </div>
    </div>
  );
}
function StudioLink({ id }: { id: string }) {
  const sound =
    course.find((x) => x.unit === id)?.id ??
    (id.startsWith("1.3") ? "link" : "schwa");
  return (
    <Link className="quiet" to={"/studio?sound=" + sound}>
      Sound practice · {course.find((x) => x.id === sound)?.title}
    </Link>
  );
}
function Lexicon({ id }: { id: string }) {
  const words = book[id].words!;
  const [i, pick] = useState(0),
    [flip, set] = useState(false);
  const w = words[i];
  return (
    <div>
      <h2>Words in context</h2>
      <StudioLink id={id} />
      <div className="choices">
        {words.map((x, j) => (
          <button
            key={x.term}
            aria-pressed={i === j}
            onClick={() => {
              pick(j);
              set(false);
            }}
          >
            {x.term}
          </button>
        ))}
      </div>
      <div className="paper" key={w.term}>
        <div className="between">
          <h2>{w.term}</h2>
          <Save id={id} target={id + "-w" + i} />
        </div>
        <p>
          {w.kind} · {w.meaning}
        </p>
        <strong>{w.chunk}</strong>
        <Voice clip={id + "-w" + i} label="Hear word" />
        <details>
          <summary>Examples and Telugu · draft</summary>
          <span lang="te">{w.te}</span>
          {w.examples.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </details>
        <button className="quiet" onClick={() => set(!flip)}>
          {flip ? "Hide meaning" : "Recall a different word"}
        </button>
        {flip && (
          <details>
            <summary>{words[(i + 1) % words.length].meaning} · reveal</summary>
            {words[(i + 1) % words.length].term}
          </details>
        )}
      </div>
    </div>
  );
}
function TeluguNote({ id }: { id: string }) {
  const { prefs } = useContext(Settings),
    { work } = useCourse();
  const auto =
    prefs.mode === "Telugu-supported" && (work[id]?.retained ?? 0) < 2;
  return (
    <details open={auto}>
      <summary>Telugu explanation · unreviewed</summary>
      <p lang="te">{book[id].te}</p>
    </details>
  );
}
function Notes({ id }: { id: string }) {
  const x = book[id],
    unit = unitOf(id),
    { work } = useCourse();
  const [show, set] = useState(false);
  const test = x.items[work[id]?.misses[0] ?? 8];
  return (
    <>
      <div className="between">
        <Link className="quiet" to="/notebook">
          ← Notebook
        </Link>
        <Save id={id} />
      </div>
      <b className="kicker">{unit.title}</b>
      <h1>{label(id)}</h1>
      <StudioLink id={id} />
      <h2>{x.say}</h2>
      <Voice clip={id} />
      <div className="paper">
        <p>{x.rule}</p>
        <TeluguNote id={id} />
        <p>{x.model}</p>
        <Voice clip={id + "-model"} label="Hear example" />
      </div>
      {x.sounds.length ? <SoundLab id={id} /> : <Transform text={x} />}
      <h2>Remember</h2>
      <p>{x.error}</p>
      {id.startsWith("1.4.") && <RoomScene />}
      {x.words && <Lexicon id={id} />}
      <h2>Try it without looking</h2>
      {x.sounds.length && test.options ? (
        <Voice
          label="Hear mystery word"
          clip={id + "-" + x.items.indexOf(test)}
        />
      ) : null}
      <p>{test.q}</p>
      <button className="quiet" onClick={() => set(!show)}>
        {show ? test.a[0] : "Reveal answer"}
      </button>
      <p>{x.task}</p>
      <Link className="primary" to={study(id)}>
        Open related lesson
      </Link>
      <Link className="quiet" to={overview(unit.id)}>
        Back to unit
      </Link>
    </>
  );
}
function Shelf({ unit }: { unit: string }) {
  const [q, search] = useState(""),
    [filter, set] = useState("All"),
    [chapter, pick] = useState(unit);
  const { saved, work, day } = useCourse();
  const results = available.filter((l) => {
    const x = book[l.id];
    return (
      (!chapter || l.id.startsWith(chapter + ".")) &&
      (filter === "All" ||
        (filter === "Saved" && saved.some((k) => k.startsWith(l.id))) ||
        (filter === "Review" && work[l.id]?.due > 0 && work[l.id].due <= day) ||
        (filter === "Grammar" && l.type.startsWith("G")) ||
        (filter === "Words" && x.words) ||
        (filter === "Sounds" && x.sounds.length) ||
        (filter === "Expressions" && l.type.includes("S"))) &&
      [
        l.title,
        l.detail,
        unitOf(l.id).grammar,
        unitOf(l.id).title,
        x.rule,
        x.te,
        x.model,
        x.say,
        ...(x.words ?? []).map((w) => w.term + " " + w.te + " " + w.chunk),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase())
    );
  });
  return (
    <>
      <h1>My English Notebook</h1>
      <SoundReview all />
      <p>
        Look up a pattern, listen or try it again. Reading doesn’t change your
        results.
      </p>
      <input
        type="search"
        aria-label="Search notes"
        placeholder="Try breakfast, present or family"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      <select
        aria-label="Unit"
        value={chapter}
        onChange={(e) => pick(e.target.value)}
      >
        <option value="">All available units</option>
        {units.slice(0, 4).map((u) => (
          <option value={u.id} key={u.id}>
            {u.title}
          </option>
        ))}
      </select>
      <div className="choices">
        {[
          "All",
          "Grammar",
          "Words",
          "Sounds",
          "Expressions",
          "Review",
          "Saved",
        ].map((t) => (
          <button key={t} aria-pressed={filter === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      {filter === "Saved" && (
        <p>
          My words ·{" "}
          {available
            .flatMap(
              (l) =>
                book[l.id].words
                  ?.filter((_, i) => saved.includes(l.id + "-w" + i))
                  .map((w) => w.term) ?? [],
            )
            .join(", ") || "Save words inside vocabulary notes."}
        </p>
      )}
      {!results.length && <p>No matching notes. Try a different topic.</p>}
      {results.map((l) => (
        <Link className="leaf" key={l.id} to={note(l.id)}>
          <small>{unitOf(l.id).title}</small>
          <h2>{l.title}</h2>
          <p>{book[l.id].say}</p>
        </Link>
      ))}
    </>
  );
}
function SoundLab({ id }: { id: string }) {
  const x = book[id];
  return (
    <>
      <div className="blackboard">
        <AudioLines />
        <h2>Listen, then imitate</h2>
        <p style={{ color: "white" }}>{x.rule}</p>
      </div>
      {[...new Set(x.sounds)].map((w) => (
        <Voice key={w} clip={id + "-" + x.sounds.indexOf(w)} label={w} />
      ))}
    </>
  );
}
function Tiles({ line }: { line: string }) {
  const words = line.split(" "),
    [order, put] = useState<number[]>([]);
  const complete = order.length === words.length;
  return (
    <details>
      <summary>Build a sentence</summary>
      <div className="slots">
        {order.map((n, i) => (
          <button key={n} onClick={() => put(order.filter((_, j) => j !== i))}>
            {words[n]}
          </button>
        ))}
      </div>
      <div className="bank">
        {words
          .map((w, i) =>
            order.includes(i) ? null : (
              <button key={i} onClick={() => put([...order, i])}>
                {w}
              </button>
            ),
          )
          .reverse()}
      </div>
      <p role="status">
        {complete
          ? order.map((i) => words[i]).join(" ") === line
            ? "You built the model."
            : "Compare with " + line
          : "Tap words in order. Tap again to remove."}
      </p>
    </details>
  );
}
function Class({ id }: { id: string }) {
  const { student, work, write, day } = useCourse();
  const u = unitOf(id),
    l = all.find((x) => x.id === id)!,
    x = book[id],
    s = work[id],
    stage = s?.stage ?? "intro",
    i = s?.index ?? 0;
  const test = u.sequence.at(-1)?.id === id,
    blocked =
      test && u.sequence.slice(0, -1).some((y) => !work[y.id]?.completed);
  const listen = l.type.includes("L") || test,
    sound = x.sounds.length > 0;
  const [value, answer] = useState(""),
    [heard, hear] = useState(false);
  const it = x.items[i];
  const mood: Mood =
    stage === "done"
      ? "celebrating"
      : s?.feedback
        ? "encouraging"
        : s?.errors
          ? "correcting"
          : stage === "intro"
            ? "greeting"
            : stage === "speak"
              ? "listening"
              : stage === "notice"
                ? sound
                  ? "demonstrating"
                  : "explaining"
                : "asking";
  const prompt =
    stage === "intro"
      ? x.say
      : stage === "notice"
        ? listen
          ? "Listen for the situation first. Which details do you expect to hear?"
          : sound
            ? "Compare the sounds first. Then try them slowly."
            : "What changes between the examples?"
        : stage === "done"
          ? "Come back for delayed recall."
          : stage === "speak"
            ? "Plan a response, practise it and then speak without looking."
            : s?.feedback
              ? "Read it aloud before moving on."
              : s?.errors
                ? "Try once more. What clue can you use?"
                : stage === "check"
                  ? "Try this without notes."
                  : "Take your time.";
  const send = async (type: string, v?: string) => {
    if (
      await write("academy", {
        lesson: id,
        type,
        ...(v === undefined ? {} : { value: v }),
      })
    ) {
      if (type !== "hint") {
        answer("");
        if (type === "next") hear(false);
      }
    }
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, i]);
  const next = u.sequence.find((y) => !work[y.id]?.completed);
  const playModel = (
    <Voice
      clip={id + "-model"}
      label="Play example"
      auto
      heard={() => hear(true)}
    />
  );
  return (
    <>
      <div className="between">
        <Link to={overview(u.id)} className="quiet">
          ← Unit {u.id}
        </Link>
        <Link className="quiet" to={note(id)}>
          Notebook
        </Link>
      </div>
      <h1>{l.title}</h1>
      <LiveMaya lesson={id} voiceFirst />
      <StudioLink id={id} />
      <progress
        aria-label="Lesson stages"
        max={11}
        value={
          stage === "done"
            ? 11
            : stage === "intro"
              ? 0
              : stage === "notice"
                ? 1
                : stage === "speak"
                  ? 4
                  : i + 2
        }
      />
      <div className="room" data-stage={stage}>
        <aside>
          <Maya animated state={mood} />
          <div>
            <small>Maya · authored</small>
            <p>{prompt}</p>
          </div>
        </aside>
        <article key={stage + i}>
          {stage === "intro" ? (
            <>
              {id === "1.1.1" && <Voice clip="welcome" label="Greeting" />}
              <Voice clip={id} label="Hear introduction" auto />
              <h2>
                {test
                  ? "Unit check"
                  : l.type === "V"
                    ? "Words in context"
                    : sound
                      ? "Clear speech"
                      : listen
                        ? "Listen for meaning"
                        : "Today’s challenge"}
              </h2>
              <p>{x.task}</p>
              <small>{l.minutes} min · suggested study time</small>
              {student ? (
                blocked ? (
                  <p>
                    Finish the earlier lessons in this unit before taking the
                    check.
                  </p>
                ) : (
                  <button className="primary" onClick={() => send("begin")}>
                    Begin lesson
                  </button>
                )
              ) : (
                <>
                  <p>
                    Sign in for saved activities. You can study every example in
                    preview.
                  </p>
                  <Link className="primary" to={note(id)}>
                    Study in preview
                  </Link>
                </>
              )}
            </>
          ) : stage === "notice" ? (
            <>
              <h2>
                {listen
                  ? "Predict and listen"
                  : sound
                    ? "Hear the difference"
                    : "Notice the pattern"}
              </h2>
              {listen ? (
                <>
                  {playModel}
                  <details>
                    <summary>Show script and shadow</summary>
                    {x.model}
                  </details>
                </>
              ) : sound ? (
                <SoundLab id={id} />
              ) : (
                <>
                  <p>{x.model}</p>
                  {playModel}
                  <Transform text={x} />
                  <Tiles line={x.forms[0]} />
                </>
              )}
              {!sound && <p>{x.rule}</p>}
              <TeluguNote id={id} />
              <details>
                <summary>A common mix-up</summary>
                {x.error}
              </details>
              {id.startsWith("1.3.") && <Morning past={false} />}
              {id.startsWith("1.4.") && <RoomScene />}
              {x.words && <Lexicon id={id} />}
              <button
                className="primary"
                disabled={listen && !heard}
                onClick={() => send("practice")}
              >
                Practise with Maya
              </button>
            </>
          ) : stage === "speak" ? (
            <>
              <Mic />
              <h2>Make it your own</h2>
              <p>{x.task}</p>
              <details>
                <summary>Hear a model</summary>
                {x.model}
                {playModel}
              </details>
              <p>
                Rehearse privately, then repeat with a different detail. No
                recording or speech score.
              </p>
              <button className="primary" onClick={() => send("rehearsed")}>
                I rehearsed aloud
              </button>
            </>
          ) : stage === "done" ? (
            <>
              <h2>
                {s.completed && !next ? "Unit completed" : "Lesson completed"}
              </h2>
              <p>{s.score} of 6 independent checks · speaking self-confirmed</p>
              <p>
                {s.retained} independent recalls · {s.review} reviews
              </p>
              {s.due > 0 && <p>Next review · {dateLabel(s.due)}</p>}
              {s.due > 0 && s.due <= day ? (
                <button className="primary" onClick={() => send("review")}>
                  Start recall
                </button>
              ) : next ? (
                <Link className="primary" to={study(next.id)}>
                  Next · {next.title}
                </Link>
              ) : (
                <Link className="primary" to={overview(u.id)}>
                  See unit results
                </Link>
              )}
              <Link to={note(id)} className="quiet">
                Revisit study notes
              </Link>
            </>
          ) : (
            <>
              <small>
                {stage === "recall"
                  ? "Delayed recall"
                  : stage === "guided"
                    ? "Guided practice · " + (i + 1) + " / 2"
                    : "Independent check · " + (i - 1) + " / 6"}
              </small>
              {sound ? (
                <Voice
                  clip={id + "-" + i}
                  label="Play sound"
                  heard={() => hear(true)}
                />
              ) : listen ? (
                playModel
              ) : null}
              <h2>{it.q}</h2>
              {s.feedback ? (
                <div role="status" className="good">
                  <strong>
                    {s.feedback === "model"
                      ? "Model"
                      : s.feedback === "supported"
                        ? "With support"
                        : "Correct on your first try"}{" "}
                    · {it.a[0]}
                  </strong>
                  <button className="primary" onClick={() => send("next")}>
                    Continue
                  </button>
                </div>
              ) : (
                <>
                  {s.errors > 0 && (
                    <div className="again" role="status">
                      {s.errors === 1
                        ? sound
                          ? "Replay the sound. Which ending or vowel do you hear?"
                          : listen
                            ? "Replay the example. Listen for the specific detail."
                            : it.q.includes("___")
                              ? "Read up to the gap. Which word fits this context?"
                              : "Try another form or open a hint."
                        : x.error}
                    </div>
                  )}
                  {sound ? (
                    <div className="choices">
                      {it.options?.map((w) => (
                        <button
                          key={w}
                          disabled={!heard}
                          onClick={() => send("answer", w)}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (value.trim()) void send("answer", value);
                      }}
                    >
                      <label>
                        Your response
                        <input
                          autoComplete="off"
                          maxLength={200}
                          value={value}
                          onChange={(e) => answer(e.target.value)}
                        />
                      </label>
                      <button className="primary" disabled={!value.trim()}>
                        Check response
                      </button>
                    </form>
                  )}
                  {s.assisted ? (
                    <div className="hint">
                      {x.rule}
                      <p>{x.model}</p>
                      <TeluguNote id={id} />
                    </div>
                  ) : (
                    <button className="quiet" onClick={() => send("hint")}>
                      Give me a hint
                    </button>
                  )}
                  {s.errors >= 2 && (
                    <button className="quiet" onClick={() => send("model")}>
                      Study the model instead
                    </button>
                  )}
                </>
              )}
            </>
          )}
        </article>
      </div>
    </>
  );
}
export default function Academy() {
  const loc = useLocation(),
    q = new URLSearchParams(loc.search),
    id = q.get("id") || "";
  const valid = Object.hasOwn(book, id);
  return (
    <div className="course4">
      {loc.pathname === "/unit" ? (
        <Unit id={id} />
      ) : loc.pathname === "/notebook" ? (
        valid ? (
          <Notes id={id} />
        ) : (
          <Shelf unit={q.get("unit") || ""} />
        )
      ) : loc.pathname === "/class" && valid ? (
        <Class id={id} />
      ) : (
        <MapView />
      )}
    </div>
  );
}

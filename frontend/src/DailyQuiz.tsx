import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, RotateCcw, ArrowRight, Sparkles } from "lucide-react";
import data from "./v4.json";

type QuizQuestion = {
  id: string;
  lessonId: string;
  prompt: string;
  answer: string;
  options: string[];
  rule: string;
};

type RawItem = {
  q?: string;
  a?: string[];
  options?: string[];
};

type RawLesson = {
  rule?: string;
  items?: RawItem[];
  sounds?: string[];
};

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildPool(): QuizQuestion[] {
  const lessons = data.lessons as Record<string, RawLesson>;
  const rawShortAnswers = new Set<string>();
  const candidates: {
    id: string;
    lessonId: string;
    prompt: string;
    answer: string;
    options?: string[];
    rule: string;
  }[] = [];

  for (const [lessonId, lesson] of Object.entries(lessons)) {
    if (lesson.sounds && lesson.sounds.length > 0) continue;
    (lesson.items || []).forEach((item, idx) => {
      const prompt = item.q?.trim();
      const answer = item.a?.[0]?.trim();
      if (!prompt || !answer || answer.length > 24) return;
      if (item.options && item.options.length >= 2) {
        candidates.push({
          id: `${lessonId}-${idx}`,
          lessonId,
          prompt,
          answer,
          options: item.options,
          rule: lesson.rule || "",
        });
      } else if (prompt.includes("___")) {
        rawShortAnswers.add(answer);
        candidates.push({
          id: `${lessonId}-${idx}`,
          lessonId,
          prompt,
          answer,
          rule: lesson.rule || "",
        });
      }
    });
  }

  const allAnswers = [...rawShortAnswers];
  return candidates.map((c) => {
    if (c.options) return { ...c, options: c.options };
    const seed = hashSeed(c.id);
    const distractors: string[] = [];
    for (let i = 0; i < allAnswers.length && distractors.length < 3; i++) {
      const pick = allAnswers[(seed + i * 7) % allAnswers.length];
      if (
        pick.toLowerCase() !== c.answer.toLowerCase() &&
        !distractors.some((d) => d.toLowerCase() === pick.toLowerCase())
      ) {
        distractors.push(pick);
      }
    }
    const combined = [c.answer, ...distractors];
    // Deterministic shuffle per question id
    for (let i = combined.length - 1; i > 0; i--) {
      const j = hashSeed(`${c.id}-${i}`) % (i + 1);
      [combined[i], combined[j]] = [combined[j], combined[i]];
    }
    return {
      id: c.id,
      lessonId: c.lessonId,
      prompt: c.prompt,
      answer: c.answer,
      options: combined,
      rule: c.rule,
    };
  });
}

function readTodayScore(): number | null {
  try {
    const raw = localStorage.getItem("companion.dailyQuiz." + todayKey());
    if (raw === null) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export function DailyQuizCard() {
  const score = readTodayScore();
  return (
    <section className="paper" style={{ margin: "14px 0" }}>
      <div className="between">
        <div>
          <small style={{ color: "#533283", fontWeight: 650 }}>
            <Sparkles size={14} style={{ verticalAlign: "-2px" }} /> DAILY QUIZ
          </small>
          <h2 style={{ margin: "4px 0" }}>
            {score !== null
              ? `Today’s quiz done · ${score} / 5`
              : "5-question daily quiz"}
          </h2>
          <p style={{ margin: "4px 0" }}>
            Quick mixed review from your lessons — takes about 2 minutes.
          </p>
        </div>
      </div>
      <Link className="primary" to="/quiz" style={{ marginTop: 10 }}>
        {score !== null ? "Practise another set" : "Start daily quiz"}{" "}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

export function DailyQuiz() {
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);

  const questions = useMemo(() => {
    const pool = buildPool();
    const seed = hashSeed(`${todayKey()}-r${round}`);
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (seed + i * 31) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 5);
  }, [round]);

  const current = questions[index];

  function choose(opt: string) {
    if (selected !== null || !current) return;
    setSelected(opt);
    if (opt.toLowerCase() === current.answer.toLowerCase()) {
      setHits((h) => h + 1);
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      setDone(true);
      try {
        localStorage.setItem("companion.dailyQuiz." + todayKey(), String(hits));
      } catch {
        // Ignore storage errors in private tabs
      }
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setSelected(null);
    setHits(0);
    setDone(false);
  }

  if (!current && !done) {
    return (
      <section className="paper">
        <h1>Daily Quiz</h1>
        <p>No quiz questions available right now.</p>
        <Link className="primary" to="/">
          Return home
        </Link>
      </section>
    );
  }

  if (done) {
    return (
      <section className="paper" style={{ maxWidth: 640, margin: "16px auto" }}>
        <CheckCircle2 size={32} color="#116149" />
        <h1>You got {hits} / 5 today</h1>
        <p>
          {hits >= 4
            ? "Strong recall today. Come back tomorrow for a fresh set."
            : "Nice warm-up. A quick review lesson will make these feel easy."}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="primary" onClick={restart}>
            <RotateCcw size={16} /> Try a fresh set
          </button>
          <Link className="quiet" to="/">
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  const isCorrect =
    selected !== null &&
    selected.toLowerCase() === current.answer.toLowerCase();

  return (
    <section className="paper" style={{ maxWidth: 640, margin: "16px auto" }}>
      <div className="between">
        <Link className="quiet" to="/">
          ← Home
        </Link>
        <small>
          Question {index + 1} of {questions.length}
        </small>
      </div>
      <div aria-hidden style={{ display: "flex", gap: 6, margin: "10px 0" }}>
        {questions.map((q, i) => (
          <span
            key={q.id}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background:
                i < index ? "#116149" : i === index ? "#55338a" : "#dfd5e7",
            }}
          />
        ))}
      </div>
      <h1>{current.prompt}</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
          margin: "16px 0",
        }}
      >
        {current.options.map((opt) => {
          const picked = selected === opt;
          const right = opt.toLowerCase() === current.answer.toLowerCase();
          const bg =
            selected === null
              ? "#fffaf6"
              : right
                ? "#e3f5ef"
                : picked
                  ? "#fff1d4"
                  : "#fffaf6";
          const border =
            selected === null
              ? "1px solid #dfd5e7"
              : right
                ? "2px solid #116149"
                : picked
                  ? "2px solid #b76717"
                  : "1px solid #dfd5e7";
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => choose(opt)}
              style={{
                minHeight: 54,
                borderRadius: 16,
                background: bg,
                border,
                color: "#2b1b3d",
                fontWeight: 650,
                fontSize: "1rem",
                padding: "10px 14px",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <aside
          aria-live="polite"
          style={{
            padding: 14,
            borderRadius: 16,
            background: isCorrect ? "#e3f5ef" : "#fff1d4",
            color: "#1b2b27",
            marginBottom: 14,
          }}
        >
          <strong>
            {isCorrect
              ? `Yes — “${current.answer}”.`
              : `Try: “${current.answer}”.`}
          </strong>
          {current.rule && <p style={{ margin: "6px 0 0" }}>{current.rule}</p>}
          <Link
            className="quiet"
            to={`/class?id=${current.lessonId}`}
            style={{ marginTop: 6, display: "inline-block" }}
          >
            Practise this with Maya →
          </Link>
        </aside>
      )}
      {selected !== null && (
        <button className="primary" onClick={next}>
          {index + 1 >= questions.length ? "See summary" : "Next question"}{" "}
          <ArrowRight size={16} />
        </button>
      )}
    </section>
  );
}

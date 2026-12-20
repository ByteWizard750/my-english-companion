import { useAccount } from "./account";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { lessons, version, type Lesson } from "./course";
import {
  initial,
  direct,
  stages,
  today,
  overdue,
  itemFor,
  type Run,
  type Event,
} from "./director";
export const key = "companion.demo." + version;
type Demo = { current: string; runs: Record<string, Run> };
const empty: Demo = { current: lessons[0].id, runs: {} };
export function readDemo(): Demo {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    const data: Demo = {
      current: lessons.find((x) => x.id === value.current)?.id || empty.current,
      runs: {},
    };
    for (const l of lessons) {
      const saved = value.runs[l.id];
      if (!saved) continue;
      const r = { ...initial };
      for (const [k, v] of Object.entries(initial)) {
        const x = saved[k];
        if (
          (typeof v === "number" &&
            Number.isSafeInteger(x) &&
            x >= 0 &&
            x < 1000000) ||
          (typeof v === "boolean" && typeof x === "boolean")
        )
          Object.assign(r, { [k]: x });
      }
      if (!stages.includes(saved.stage)) continue;
      r.stage = saved.stage;
      if (["correct", "retry", "partial", "model"].includes(saved.feedback))
        r.feedback = saved.feedback;
      if (
        r.review > 6 ||
        r.index > 10 ||
        (r.stage === "Guided speaking" && r.index >= l.questions.length) ||
        (["Assessment", "Build", "Revision"].includes(r.stage) &&
          !itemFor(l, r))
      )
        continue;
      data.runs[l.id] = r;
    }
    return data;
  } catch {
    return empty;
  }
}
const Context = createContext({
  data: empty,
  save: (d: Demo) => {
    void d;
  },
});
export function Preview({ children }: { children: ReactNode }) {
  const { student } = useAccount();
  const [data, save] = useState(() => (student ? empty : readDemo())),
    [failed, set] = useState(false);
  useEffect(() => {
    try {
      if (student) return;
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      set(true);
    }
  }, [data]);
  return (
    <Context.Provider value={{ data: student || data, save }}>
      {failed && <p role="alert">Preview progress applies to this tab only.</p>}
      {children}
    </Context.Provider>
  );
}
export function usePlan() {
  const { data, save } = useContext(Context);
  const { student, write } = useAccount();
  const run = (l: Lesson) => data.runs[l.id] || initial;
  const current = lessons.find((l) => l.id === data.current) || lessons[0];
  const due = lessons.filter((l) => overdue(run(l), student?.day));
  const next =
    run(current).stage === "Complete"
      ? lessons.find((l) => !run(l).origin) || current
      : current;
  return {
    data,
    run,
    current,
    next: lessons.find((l) => l.id === student?.plan.next) || next,
    due,
    reset: () => {
      save(empty);
      try {
        localStorage.removeItem("companion.demo.1");
      } catch {
        /* unavailable */
      }
    },
    send: (l: Lesson, e: Event) => {
      if (student) {
        const type =
          e.type === "next" &&
          ["Guided speaking", "Free speaking"].includes(run(l).stage)
            ? "selfConfirm"
            : e.type;
        void write("events", {
          lesson: l.id,
          type,
          ...(e.type === "answer" ? { value: e.value } : {}),
        });
        return;
      }
      save({
        current: l.id,
        runs: { ...data.runs, [l.id]: direct(l, run(l), e, today()) },
      });
    },
  };
}

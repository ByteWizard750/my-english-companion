import { version } from "./course";
import { repairItems, type Lesson, type Exercise } from "./course";
import type { Mood } from "./Maya";
export const policy = {
  days: [1, 2, 4, 7, 14, 30],
  core: 4,
  repair: 2,
  limit: 3,
  pass: 7,
};
export function today(date = new Date()) {
  return (
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
}
export const dateLabel = (day: number) =>
  new Date(day * 86400000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
export const stages = [
  "Introduction",
  "Understand",
  "Build",
  "Guided speaking",
  "Free speaking",
  "Assessment",
  "Complete",
  "Revision",
] as const;
export type Stage = (typeof stages)[number];
export type Verdict = "correct" | "partial" | "retry" | "model";
export type Run = {
  stage: Stage;
  index: number;
  paused: boolean;
  assisted: boolean;
  miss: number;
  feedback: Verdict | null;
  attempts: number;
  correct: number;
  independent: number;
  hints: number;
  help: number;
  check: number;
  review: number;
  retained: number;
  origin: number;
  due: number;
  repair: boolean;
  remedied: boolean;
  coreWins: number;
  reviewWins: number;
};
export const initial: Run = {
  stage: "Introduction",
  index: 0,
  paused: false,
  assisted: false,
  miss: 0,
  feedback: null,
  attempts: 0,
  correct: 0,
  independent: 0,
  hints: 0,
  help: 0,
  check: 0,
  review: 0,
  retained: 0,
  origin: 0,
  due: 0,
  repair: false,
  remedied: false,
  coreWins: 0,
  reviewWins: 0,
};
export type Event =
  | {
      type:
        | "begin"
        | "next"
        | "pause"
        | "resume"
        | "hint"
        | "telugu"
        | "retry"
        | "optional"
        | "review"
        | "repeat"
        | "practice"
        | "model"
        | "explain";
    }
  | { type: "answer"; value: string; heard?: boolean };
export type TeacherContract = {
  context: {
    version: number;
    lesson: string;
    stage: Stage;
    objective: string;
    language: string;
    item: number;
  };
  instruction: "explain" | "hint" | "recast" | "prompt";
  response: { kind: "text" | "self-check" | "speech"; transient: string };
  output: {
    explanation: string;
    hint?: string;
    telugu?: string;
    question?: string;
    mood: Mood;
    speech?: { text: string; rate: number };
  };
};
export interface SpeechAdapters {
  recognise: (input: Blob) => Promise<string>;
  play: (text: string, rate: number) => Promise<void>;
  assess: (
    reference: string,
    input: Blob,
  ) => Promise<{ validated: true; focus: string } | { validated: false }>;
}
export function normal(x: string) {
  return x
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[.,?!]/g, "")
    .replace(/\b(he|she|i|they|we)'ll\b/g, "$1 will")
    .replace(/^(yesterday|every day|last night) (.+)$/, "$2 $1")
    .trim()
    .replace(/\s+/g, " ");
}
export function judge(item: Exercise, input: string): Verdict {
  const value = normal(input);
  if (item.accept.some((x) => normal(x) === value)) return "correct";
  const words = value.split(" ");
  return item.accept.some(
    (a) =>
      normal(a)
        .split(" ")
        .filter((x) => words.includes(x)).length >= 2,
  ) ||
    (value === "visitted" && item.accept.includes("visited"))
    ? "partial"
    : "retry";
}
export function itemFor(l: Lesson, r: Run) {
  if (r.stage === "Build")
    return r.repair ? repairItems[l.id] : l.drills[r.index];
  if (r.stage === "Assessment") return l.check[r.index];
  if (r.stage === "Revision")
    return l.returns[l.id === "K1" ? r.index : r.review];
}
export const reached = (r: Run) =>
  r.feedback === "correct" || r.feedback === "model";
export const overdue = (r: Run, day = today()) => !!r.due && r.due <= day;
export function standing(l: Lesson, r: Run, day = today()) {
  if (overdue(r, day) || r.miss >= policy.repair || r.stage === "Revision")
    return "Needs revision";
  if (!r.origin)
    return r.stage === "Introduction" ? "Not started" : "In progress";
  if (r.check < (l.id === "VW" ? 6 : l.id === "K1" ? 8 : policy.pass))
    return "Completed";
  if (l.id.startsWith("G") && r.retained >= 3) return "Provisional mastery";
  return "Demonstrated understanding";
}
export function direct(l: Lesson, r: Run, event: Event, day: number): Run {
  const e = event.type,
    stage = r.stage,
    item = itemFor(l, r);
  const move = (stage: Stage, index = 0): Run => ({
    ...r,
    stage,
    index,
    miss: 0,
    feedback: null,
    assisted: false,
    repair: false,
    remedied: false,
  });
  if (r.paused) return e === "resume" ? { ...r, paused: false } : r;
  if (e === "pause") return { ...r, paused: true };
  if (e === "repeat" && stage === "Complete")
    return { ...move("Introduction"), check: 0, coreWins: 0 };
  if (e === "review" && stage === "Complete" && overdue(r, day))
    return { ...move("Revision"), reviewWins: 0 };
  if (e === "begin" && stage === "Introduction") return move("Understand");
  if (e === "next" && stage === "Understand") return move("Build");
  if (e === "next" && stage === "Guided speaking")
    return r.index + 1 < l.questions.length
      ? move(stage, r.index + 1)
      : move("Free speaking");
  if (e === "next" && stage === "Free speaking") return move("Assessment");
  if (e === "telugu" && !item) return { ...r, help: r.help + 1 };
  if (!item) return r;
  if (
    e === "optional" &&
    stage === "Build" &&
    !r.repair &&
    r.index >= policy.core &&
    r.coreWins >= 2
  )
    return move("Guided speaking");
  if (e === "telugu" || e === "hint" || e === "explain")
    return {
      ...r,
      assisted: true,
      hints: r.hints + Number(e !== "telugu"),
      help: r.help + Number(e === "telugu"),
    };
  if (
    e === "practice" &&
    r.miss >= policy.repair &&
    stage === "Build" &&
    r.index < policy.core &&
    !r.repair &&
    !r.remedied
  )
    return { ...r, repair: true, feedback: null, miss: 0, assisted: true };
  if (e === "retry" && r.feedback && !reached(r))
    return { ...r, feedback: null };
  if (e === "model" && r.miss >= policy.limit && !reached(r))
    return { ...r, feedback: "model", assisted: true };
  if (event.type === "answer" && !r.feedback && normal(event.value)) {
    const feedback = judge(item, event.value),
      ok = feedback === "correct",
      win = Number(
        ok &&
          !r.assisted &&
          !r.miss &&
          !r.repair &&
          (!item.audio || event.heard === true),
      );
    return {
      ...r,
      feedback,
      miss: r.miss + Number(!ok),
      attempts: r.attempts + 1,
      correct: r.correct + Number(ok),
      independent: r.independent + win,
      coreWins: r.coreWins + (stage === "Build" ? win : 0),
      check: r.check + (stage === "Assessment" ? win : 0),
      reviewWins: r.reviewWins + (stage === "Revision" ? win : 0),
    };
  }
  if (e !== "next" || !reached(r)) return r;
  if (r.repair)
    return { ...move("Build", r.index), remedied: true, assisted: true };
  if (stage === "Build")
    return r.index + 1 < l.drills.length
      ? move(stage, r.index + 1)
      : move("Guided speaking");
  if (stage === "Assessment") {
    if (r.index + 1 < l.check.length) return move(stage, r.index + 1);
    return {
      ...move("Complete"),
      origin: r.origin || day,
      due: r.origin ? r.due : day + policy.days[0],
    };
  }
  if (stage === "Revision") {
    if (l.id === "K1" && r.index + 1 < l.returns.length)
      return move(stage, r.index + 1);
    const review = r.review + 1;
    return {
      ...move("Complete"),
      review,
      retained: r.retained + Number(r.reviewWins >= (l.id === "K1" ? 8 : 1)),
      due:
        review >= policy.days.length
          ? 0
          : Math.max(day + 1, r.origin + policy.days[review]),
    };
  }
  return r;
}

// Stable for this frozen content version. Reordering exercises requires a version bump.
export function lessonContext(l: Lesson, r: Run, language: string) {
  const item = itemFor(l, r);
  const position = r.stage === "Revision" && l.id !== "K1" ? r.review : r.index;
  return {
    version,
    lesson: l.id,
    unit: l.unit,
    stage: r.stage,
    objective: l.objective,
    language,
    item: position,
    activityId: [version, l.id, r.stage, r.repair ? "repair" : position].join(
      ".",
    ),
    prompt:
      item?.prompt ??
      (r.stage === "Free speaking"
        ? l.free
        : r.stage === "Guided speaking"
          ? l.questions[r.index]
          : l.rule),
    errors: r.miss,
    assisted: r.assisted,
  };
}

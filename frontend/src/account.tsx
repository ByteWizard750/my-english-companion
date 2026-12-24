import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Run } from "./director";
import { lessons, topics, version } from "./course";
import { Maya } from "./Maya";
import { Settings, Listen, defaults } from "./ui";
type Profile = typeof defaults & {
  name: string;
  native: string;
  teaching: string;
  experience: string;
  confidence: string;
  minutes: number;
  goals: string[];
  topics: string[];
  interests: string;
  zone: string;
};
export type Student = {
  sounds?: Record<string, import("./SoundStudio").Evidence>;
  academy?: import("./Academy").Snapshot;
  maya?: { tutor: string; voice: boolean; recognizer?: string } | null;
  account: number;
  history: {
    progress__lesson: string;
    action: "classComplete" | "reviewComplete";
    independent: boolean;
    created: string;
  }[];
  profile: Profile;
  version: number;
  revision: number;
  step: number;
  day: number;
  current: string;
  runs: Record<string, Run>;
  placement: Record<string, boolean | null>;
  question: null | {
    id: string;
    cue: string;
    skill: string;
    audio: string;
    total: number;
  };
  plan: {
    next: string;
    recommended: string;
    strengths: string[];
    gaps: string[];
    prerequisites: string[];
    due: string[];
    minutes: number;
    upcoming: string[];
  };
};
type Session = { csrf: string; learner: Student | null };
type Account = {
  csrf?: string;
  student: Student | null;
  write: (area: string, data: object) => Promise<boolean>;
  exit: () => void;
  busy: boolean;
};
export const AccountContext = createContext<Account>({
  student: null,
  write: async () => false,
  exit: () => {},
  busy: false,
});
export const useAccount = () => useContext(AccountContext);
class Failure extends Error {
  constructor(public code: number) {
    super();
  }
}
export async function api<T>(
  route: string,
  csrf = "",
  body?: object,
): Promise<T> {
  const response = await fetch("/api/v1/" + route, {
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    method: body ? "POST" : "GET",
    headers: body
      ? { "Content-Type": "application/json", "X-CSRFToken": csrf }
      : {},
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Failure(response.status);
  return response.json();
}
function message(error: unknown) {
  if (error instanceof Failure)
    return (
      (
        {
          400: "Check your entries and try again.",
          401: "That username or password didn’t match.",
          403: "Your session changed. Reload to sign in again.",
          409: "Progress has changed on another page. Reload to continue.",
          429: "Too many attempts. Try again in ten minutes.",
        } as Record<number, string>
      )[error.code] || "Service unavailable. Reload to check your progress."
    );
  return "Connection interrupted. Reload to check what was saved.";
}
const previewKey = "companion.previewOnly";
function preview(on: boolean) {
  try {
    if (on) sessionStorage.setItem(previewKey, "yes");
    else sessionStorage.removeItem(previewKey);
  } catch {
    /* private browser */
  }
}
function isDemo() {
  try {
    return sessionStorage.getItem(previewKey) === "yes";
  } catch {
    return false;
  }
}
export function Gate({ children }: { children: ReactNode }) {
  const [demo, setDemo] = useState(isDemo),
    [session, setSession] = useState<Session | null>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const student = session?.learner || null;
  useEffect(() => {
    if (demo) return;
    let alive = true;
    api<Session>("session")
      .then((result) => {
        if (alive) setSession(result);
      })
      .catch((e) => {
        if (alive) setError(message(e));
      });
    return () => {
      alive = false;
    };
  }, [demo]);
  useEffect(() => {
    if (!student) return;
    const channel =
      typeof BroadcastChannel !== "undefined"
        ? new BroadcastChannel("companion.account")
        : null;
    let active = true;
    const invalidate = () => {
      setSession(null);
      location.replace("/");
    };
    if (channel) channel.onmessage = invalidate;
    const check = async () => {
      if (document.hidden || pending.current) return;
      try {
        const state = await api<Session>("session");
        if (!active) return;
        if (
          !state.learner ||
          state.learner.account !== student.account ||
          state.learner.version !== version
        )
          invalidate();
        else if (
          !pending.current &&
          (state.learner.revision !== student.revision ||
            state.learner.day !== student.day)
        )
          setSession(state);
      } catch {
        if (!active) return;
        setSession(null);
        setError("Session could not be verified. Reload to reconnect.");
      }
    };
    const visible = () => {
      if (!document.hidden) void check();
    };
    const restore = (e: PageTransitionEvent) => {
      if (e.persisted) invalidate();
    };
    const timer = setInterval(check, 60000);
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("pageshow", restore);
    return () => {
      active = false;
      clearInterval(timer);
      channel?.close();
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("pageshow", restore);
    };
  }, [student]);
  async function write(area: string, data: object) {
    if (!session || pending.current) return false;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      if (area === "login" || area === "logout") {
        const result = await api<Session>(area, session.csrf, data);
        setSession(result);
        if (typeof BroadcastChannel !== "undefined") {
          const ch = new BroadcastChannel("companion.account");
          ch.postMessage("changed");
          ch.close();
        }
        if (area === "logout") location.replace("/");
      } else if (student) {
        const learner = await api<Student>(area, session.csrf, {
          revision: student.revision,
          version: area === "academy" ? 4 : version,
          requestId: crypto.randomUUID(),
          data,
        });
        setSession({ ...session, learner });
      }
      return true;
    } catch (e) {
      if (
        area === "logout" ||
        (e instanceof Failure && [403, 409].includes(e.code))
      )
        setSession(null);
      setError(
        area === "logout"
          ? "Sign-out could not be confirmed. Reconnect and retry sign-out."
          : message(e),
      );
      return false;
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  function exit() {
    if (demo) {
      preview(false);
      location.replace("/");
    } else void write("logout", {});
  }
  const account = { csrf: session?.csrf, student, busy, write, exit };
  const alert = error && (
    <div className="noticebox" role="alert">
      {error}
      <button onClick={() => location.reload()}>Reload</button>
      {session && <button onClick={() => setError("")}>Dismiss</button>}
    </div>
  );
  if (!session && !demo)
    return (
      <main>
        {alert || <p role="status">Opening your classroom…</p>}
        {error && (
          <button
            className="quiet"
            onClick={() => {
              preview(true);
              setDemo(true);
              setError("");
            }}
          >
            Use local preview
          </button>
        )}
      </main>
    );
  if (student && student.version !== version)
    return (
      <main>
        Course update required. Reload the app.
        <button onClick={exit}>Sign out</button>
      </main>
    );
  return (
    <AccountContext.Provider value={account}>
      {alert}
      {busy && (
        <div className="saving" role="status">
          Saving…
        </div>
      )}
      <div inert={busy} className="accountShell">
        {demo || student?.step === 4 ? (
          children
        ) : student ? (
          <main className="focusbox">
            <button className="quiet" onClick={exit}>
              Sign out
            </button>
            <Setup
              key={student.step + "-" + student.question?.id}
              learner={student}
            />
          </main>
        ) : (
          <main className="focusbox gateway">
            <div className="stage">
              <span className="salute">Hello, I’m Maya</span>
              <Maya state="greeting" />
            </div>
            <h1>My English Companion</h1>
            <p>Sign in to continue your private classes.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                void write("login", {
                  username: f.get("username"),
                  password: f.get("password"),
                });
              }}
            >
              <label>
                Username
                <input
                  required
                  name="username"
                  autoComplete="username"
                  autoCapitalize="none"
                  maxLength={150}
                />
              </label>
              <label>
                Password
                <input
                  required
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  maxLength={512}
                />
              </label>
              <button className="primary">Sign in</button>
            </form>
            <button
              className="quiet"
              onClick={() => {
                preview(true);
                setDemo(true);
                setError("");
              }}
            >
              Explore local preview
            </button>
            <small>
              Preview work stays on this browser. Signing in starts a separate
              learning record.
            </small>
            <details>
              <summary>Need an account or password reset?</summary>Ask your
              family administrator to create an account or reset your password
              privately.
            </details>
          </main>
        )}
      </div>
    </AccountContext.Provider>
  );
}
const goals = ["Conversation", "Grammar", "Vocabulary", "Pronunciation"],
  interests = ["Work", "Cooking", "Travel", "Family", "Shopping"];
function FormFields({
  step,
  p,
  set,
}: {
  step: number;
  p: Profile;
  set: (v: Profile) => void;
}) {
  const option = (
    k: keyof Profile,
    label: string,
    items: (number | string)[],
  ) => (
    <label>
      {label}
      <select
        value={String(p[k])}
        onChange={(e) =>
          set({
            ...p,
            [k]: k === "minutes" ? Number(e.target.value) : e.target.value,
          })
        }
      >
        {items.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
  const chips = (k: "goals" | "topics", items: string[]) => (
    <div className="choices">
      {items.map((v) => (
        <button
          type="button"
          key={v}
          aria-pressed={p[k].includes(v)}
          onClick={() =>
            set({
              ...p,
              [k]: p[k].includes(v)
                ? p[k].filter((x) => x !== v)
                : [...p[k], v],
            })
          }
        >
          {v}
        </button>
      ))}
    </div>
  );
  return (
    <>
      {(step === 0 || step === 4) && (
        <>
          <label>
            Preferred name
            <input
              autoComplete="given-name"
              required
              maxLength={48}
              value={p.name}
              onChange={(e) => set({ ...p, name: e.target.value })}
            />
          </label>
          <details open={step === 4}>
            <summary>
              {p.native} · {p.zone}
            </summary>
            <label>
              Native language
              <input
                required
                maxLength={32}
                value={p.native}
                onChange={(e) => set({ ...p, native: e.target.value })}
              />
            </label>
            <label>
              Review timezone
              <select
                value={p.zone}
                onChange={(e) => set({ ...p, zone: e.target.value })}
              >
                {[
                  ...new Set([
                    p.zone,
                    "Asia/Kolkata",
                    "UTC",
                    ...Intl.supportedValuesOf("timeZone"),
                  ]),
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          </details>
        </>
      )}
      {(step === 1 || step === 4) && (
        <>
          <strong>My goals · choose one or more</strong>
          {chips("goals", goals)}
          <details open={step === 4}>
            <summary>
              Experience · {p.experience} · {p.confidence}
            </summary>
            {option("experience", "English experience", [
              "Starting",
              "Intermediate",
              "Experienced",
            ])}
            {option("confidence", "Speaking confidence", [
              "Hesitant",
              "Building",
              "Comfortable",
            ])}
          </details>
        </>
      )}
      {(step === 2 || step === 4) && (
        <>
          <strong>Topics · choose one or more</strong>
          {chips("topics", interests)}
          <strong>Daily minutes</strong>
          <div className="choices">
            {[5, 10, 15, 20, 30].map((m) => (
              <button
                type="button"
                key={m}
                aria-pressed={p.minutes === m}
                onClick={() => set({ ...p, minutes: m })}
              >
                {m}
              </button>
            ))}
          </div>
          <details open={step === 4}>
            <summary>
              {p.teaching} · {p.mode}
            </summary>
            {option("teaching", "Teaching language", [
              "English and Telugu",
              "English",
            ])}
            {step === 2 &&
              option("mode", "Assistance", [
                "Telugu-supported",
                "Bilingual",
                "English-focused",
              ])}
          </details>
          <label>
            Other interests (optional)
            <input
              maxLength={100}
              value={p.interests}
              onChange={(e) => set({ ...p, interests: e.target.value })}
            />
          </label>
        </>
      )}
    </>
  );
}
export function Setup({ learner }: { learner: Student }) {
  const { write } = useAccount();
  const [p, set] = useState(learner.profile),
    [answer, change] = useState(""),
    [heard, played] = useState(false),
    [choice, choose] = useState(learner.plan.recommended),
    [saved, save] = useState(false);
  const { step, question: q, plan } = learner;
  const payload = [
    { name: p.name, native: p.native, zone: p.zone },
    { experience: p.experience, confidence: p.confidence, goals: p.goals },
    {
      teaching: p.teaching,
      minutes: p.minutes,
      topics: p.topics,
      interests: p.interests,
      mode: p.mode,
    },
  ][step];
  return (
    <>
      {step !== 4 && (
        <>
          <div className="faculty intro">
            <Maya state={q && step === 3 ? "explaining" : "greeting"} />
            <div>
              <b>Maya · scripted guide</b>
              <p>
                {
                  [
                    "What should I call you?",
                    "What would you like to improve?",
                    "What fits into your day?",
                    q
                      ? "Try a few short questions. Skip anything you’re unsure of."
                      : "Here’s where I’d start.",
                  ][step]
                }
              </p>
            </div>
          </div>
          <progress
            aria-label="Getting started"
            max={14}
            value={step + Object.keys(learner.placement).length}
          />
          <h1>
            {
              [
                "Welcome",
                "Your English",
                "Daily practice",
                q ? "Find your starting point" : "Your learning path",
              ][step]
            }
          </h1>
        </>
      )}
      {step === 3 ? (
        q ? (
          <section>
            <small>
              {q.skill} · {Object.keys(learner.placement).length + 1}/{q.total}
            </small>
            <h2>{q.cue}</h2>
            {q.audio && (
              <Settings.Provider
                value={{
                  prefs: p,
                  drill: null,
                  remember: () => {},
                  update: () => {},
                }}
              >
                <Listen
                  text={q.audio}
                  label="Play reference"
                  onPlayed={() => played(true)}
                />
                <small>Skip if no local English voice is available.</small>
              </Settings.Provider>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void write("placement", { id: q.id, answer });
              }}
            >
              <input
                aria-label="Placement answer"
                autoComplete="off"
                maxLength={256}
                value={answer}
                onChange={(e) => change(e.target.value)}
              />
              <button
                className="primary"
                disabled={!answer.trim() || (!!q.audio && !heard)}
              >
                Check and continue
              </button>
            </form>
            <button
              className="quiet"
              onClick={() => write("placement", { id: q.id, answer: "" })}
            >
              Skip question
            </button>
          </section>
        ) : (
          <section>
            <strong>
              Recommended ·{" "}
              {lessons.find((l) => l.id === plan.recommended)?.title}
            </strong>
            <p>
              Strong answers ·{" "}
              {plan.strengths.join(", ") || "More practice will help us decide"}
            </p>
            <p>
              Practise ·{" "}
              {plan.gaps.join(", ") || "No gaps identified in attempted items"}
            </p>
            {plan.prerequisites.map((id) => (
              <small key={id}>
                Review · {topics.find((t) => t.id === id)?.title}
              </small>
            ))}
            <p>
              This short check suggests a starting point. It does not measure
              speaking or certify a level.
            </p>
            <label>
              Start with
              <select value={choice} onChange={(e) => choose(e.target.value)}>
                {lessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="primary"
              onClick={() => write("start", { lesson: choice })}
            >
              Open my classroom
            </button>
          </section>
        )
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            save(
              await write(
                step === 4 ? "profile" : "onboarding",
                step === 4
                  ? {
                      ...p,
                      mode: learner.profile.mode,
                      speed: learner.profile.speed,
                      large: learner.profile.large,
                      reduced: learner.profile.reduced,
                    }
                  : payload,
              ),
            );
          }}
          onChange={() => save(false)}
        >
          <FormFields step={step} p={p} set={set} />
          <button
            className="primary"
            disabled={
              ((step === 1 || step === 4) && !p.goals.length) ||
              ((step === 2 || step === 4) && !p.topics.length)
            }
          >
            {step === 4 ? "Save profile" : "Continue"}
          </button>
          {step === 4 && saved && <small role="status">Profile saved</small>}
        </form>
      )}
    </>
  );
}

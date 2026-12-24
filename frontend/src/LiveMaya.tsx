import { useEffect, useRef, useState } from "react";
import { Mic, Send, Square, AudioLines, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Maya } from "./Maya";
import { Voice, stopVoice } from "./Voice";
import { useAccount } from "./account";
import { encodeTurn } from "./record";
import "./live.css";

const scenes = [
  "Lesson",
  "Introductions",
  "Shopping",
  "Neighbours",
  "Doctor",
  "Ordering food",
  "Travel",
  "Phone calls",
  "Daily routines",
  "Family and interests",
  "Opinions",
];
type Reply = {
  say: string;
  telugu: string;
  title: string;
  kind: string;
  example: string;
  negative: string;
  question: string;
  focus: string;
  quote: string;
  better: string;
  followUp: string;
};
type Phase =
  | "Ready"
  | "Opening microphone"
  | "Listening"
  | "Transcribing"
  | "Thinking"
  | "Preparing voice"
  | "Speaking";
type ResponseData = {
  result: Reply & { transcript: string; audio: string };
  model: string;
  ms: number;
};

function Board({ reply: r }: { reply: Reply }) {
  const [form, pick] = useState(0);
  const options = [r.example, r.negative, r.question];
  const sentence = options[form],
    pos = r.focus ? sentence.indexOf(r.focus) : -1;
  return (
    <div className="liveBoard">
      <small>{r.kind.toUpperCase()}</small>
      <h3>{r.title}</h3>
      {r.kind === "timeline" && <p>Past ───── Now ───── Future</p>}
      <p>
        {pos < 0 ? (
          sentence
        ) : (
          <>
            {sentence.slice(0, pos)}
            <mark>{r.focus}</mark>
            {sentence.slice(pos + r.focus.length)}
          </>
        )}
      </p>
      {(r.negative || r.question) && (
        <div className="liveRow">
          {options.map(
            (v, i) =>
              v && (
                <button
                  key={i}
                  aria-pressed={form === i}
                  onClick={() => pick(i)}
                >
                  {["Statement", "Negative form", "Question form"][i]}
                </button>
              ),
          )}
        </div>
      )}
      {r.quote && r.better && (
        <p>
          “{r.quote}” → <strong>{r.better}</strong>
        </p>
      )}
    </div>
  );
}

export function LiveMaya({
  lesson,
  conversation = false,
}: {
  lesson: string;
  conversation?: boolean;
}) {
  const { student, csrf } = useAccount();
  const [open, toggle] = useState(false),
    [scene, choose] = useState(conversation ? "Introductions" : "Lesson");
  const [reply, setReply] = useState<Reply>(),
    [question, edit] = useState(""),
    [error, warn] = useState("");
  const [phase, status] = useState<Phase>("Ready"),
    [transcribed, confirm] = useState(false);
  const [history, remember] = useState<{ user: string; maya: string }[]>([]),
    [later, defer] = useState(true),
    [mixed, mix] = useState(false);
  const [voiceMode, enable] = useState(conversation),
    [consent, agree] = useState(false);
  const [playback, replay] = useState(0);
  const [clips, save] = useState<Record<string, string>>({}),
    [playing, select] = useState(""),
    [last, setLast] = useState("");
  const controller = useRef<AbortController | null>(null),
    rec = useRef<MediaRecorder | null>(null),
    timer = useRef(0),
    root = useRef<HTMLElement>(null);
  function cancel() {
    controller.current?.abort();
    controller.current = null;
    clearTimeout(timer.current);
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onstop = null;
      r.stream.getTracks().forEach((t) => t.stop());
    }
    stopVoice();
  }
  useEffect(() => () => cancel(), []);
  if (!student?.maya) return null;
  const busy = phase !== "Ready" && phase !== "Speaking";
  function reset() {
    cancel();
    warn("");
    status("Ready");
    remember([]);
    setReply(undefined);
    edit("");
    save({});
    select("");
    confirm(false);
    setLast("");
  }
  function begin(p: Phase) {
    cancel();
    warn("");
    select("");
    status(p);
    const c = new AbortController();
    controller.current = c;
    return c;
  }
  async function request(c: AbortController, operation: string, data: object) {
    if (c.signal.aborted) throw Error();
    timer.current = window.setTimeout(() => c.abort(), 24000);
    const res = await fetch("/api/v1/maya", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      signal: c.signal,
      headers: {
        "X-CSRFToken": csrf || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        operation,
        data,
        synthetic: true,
        id: crypto.randomUUID(),
      }),
    });
    if (!res.ok)
      throw Error(
        (
          {
            400: "Check the text or recording. Avoid private details.",
            403: "Session changed or access disabled. Reload to continue.",
            409: "This request was already submitted.",
            429: "Practice limit reached. Try later or continue your lesson.",
            503: "This service is unavailable. You can still use your lesson.",
          } as Record<number, string>
        )[res.status] ||
          "Maya could not finish. Try again or continue your lesson.",
      );
    const result: ResponseData = await res.json();
    if (c.signal.aborted) throw Error();
    return result;
  }
  function finish(c: AbortController, e?: unknown) {
    if (controller.current !== c) return;
    clearTimeout(timer.current);
    controller.current = null;
    status("Ready");
    if (e)
      warn(
        c.signal.aborted
          ? "Request timed out. Try again."
          : e instanceof Error &&
              !(e instanceof TypeError || e instanceof DOMException)
            ? e.message
            : "Connection interrupted or audio unsupported. Type instead.",
      );
  }
  async function ask(review = false) {
    if (busy || (!review && !question.trim())) return;
    const c = begin("Thinking"),
      message = review ? "Review our recent practice" : question.trim();
    try {
      const { result: r } = await request(c, "ask", {
        lesson,
        message,
        scene,
        corrections: later ? "End" : "Now",
        review,
        history,
      });
      if (controller.current !== c) return;
      if (!review) {
        remember(
          [...history, { user: message, maya: r.say + " " + r.followUp }].slice(
            -4,
          ),
        );
        edit("");
        confirm(false);
      }
      setReply(r);
      setLast(message);
      save({});
      select("");
      finish(c);
      if (voiceMode && student?.maya?.voice) void speak("en-IN", r.say, true);
      root.current
        ?.querySelector(".liveHead")
        ?.scrollIntoView({ block: "start" });
    } catch (e) {
      finish(c, e);
    }
  }
  async function hear() {
    if (busy || !consent) return;
    const c = begin("Opening microphone");
    try {
      if (
        !navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined"
      )
        throw Error("Microphone unavailable. Use HTTPS or localhost, or type.");
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          noiseSuppression: true,
          echoCancellation: true,
        },
      });
      const release = () => stream.getTracks().forEach((t) => t.stop());
      if (c.signal.aborted) {
        release();
        return;
      }
      try {
        const mimeType = [
          "audio/webm;codecs=opus",
          "audio/mp4",
          "audio/ogg;codecs=opus",
        ].find((x) => MediaRecorder.isTypeSupported(x));
        const r = new MediaRecorder(
          stream,
          mimeType ? { mimeType } : undefined,
        );
        rec.current = r;
        const parts: Blob[] = [];
        r.ondataavailable = (e) => parts.push(e.data);
        r.onerror = () => {
          release();
          r.onstop = null;
          finish(c, Error("Recording interrupted. Type instead."));
        };
        r.onstop = async () => {
          release();
          if (c.signal.aborted) return;
          clearTimeout(timer.current);
          status("Transcribing");
          try {
            const wav = await encodeTurn(new Blob(parts, { type: r.mimeType }));
            const { result } = await request(c, "hear", {
              wav,
              consent,
              mode: mixed ? "codemix" : "verbatim",
            });
            root.current?.querySelector("details")?.removeAttribute("open");
            requestAnimationFrame(() =>
              root.current?.querySelector("textarea")?.focus(),
            );
            edit(result.transcript);
            confirm(true);
            finish(c);
          } catch (e) {
            finish(c, e);
          }
        };
        r.start();
        status("Listening");
        timer.current = window.setTimeout(() => {
          if (r.state === "recording") r.stop();
        }, 19000);
      } catch (e) {
        release();
        throw e;
      }
    } catch {
      finish(
        c,
        Error("Microphone access failed. Allow access or type your question."),
      );
    }
  }
  async function speak(language: string, text: string, fresh = false) {
    if (busy) return;
    if (language === "te-IN") {
      const el = root.current?.querySelector("p[lang=te]")?.closest("details");
      if (el) el.open = true;
    }
    const c = begin("Preparing voice");
    try {
      if (fresh || !clips[language]) {
        const { result } = await request(c, "speak", { text, language });
        save({
          ...(fresh ? {} : clips),
          [language]: "data:audio/wav;base64," + result.audio,
        });
      }
      replay((x) => x + 1);
      select(language);
      finish(c);
    } catch (e) {
      finish(c, e);
    }
  }
  if (!open)
    return (
      <button
        className="launchMaya"
        onClick={() => {
          stopVoice();
          toggle(true);
        }}
      >
        <AudioLines />{" "}
        {conversation ? "Start AI conversation" : "Ask Maya about this lesson"}
      </button>
    );
  return (
    <section ref={root} className="liveMaya" aria-label="Maya practice">
      <button
        className="quiet"
        onClick={() => {
          reset();
          agree(false);
          toggle(false);
        }}
      >
        <ArrowLeft size={16} />
        {conversation ? "End practice" : "Return to lesson"}
      </button>
      <div className="liveHead">
        <Maya
          animated
          state={
            phase === "Listening"
              ? "listening"
              : busy
                ? "thinking"
                : reply?.quote
                  ? "correcting"
                  : reply
                    ? "asking"
                    : "greeting"
          }
        />
        <div>
          <small>AI · Synthetic practice</small>
          <h2>Maya</h2>
          <strong role="status">{phase}</strong>
        </div>
      </div>
      {student.maya.voice && (
        <button
          aria-pressed={voiceMode}
          disabled={busy}
          onClick={() => enable(!voiceMode)}
        >
          Voice mode · {voiceMode ? "On" : "Off"}
        </button>
      )}
      <details key={reply ? "reply" : "start"} open={!reply}>
        <summary>Practice settings · {scene}</summary>
        <p className="disclosure">
          Synthetic practice only · {student.maya.tutor} receives questions,
          lesson context and recent turns.{" "}
          {student.maya.voice
            ? `Audio goes to ${student.maya.recognizer ?? "sarvam"} for transcription and generated text goes to Sarvam for speech.`
            : "Voice disabled."}{" "}
          Use fictional details and test audio only. No pronunciation scoring.
        </p>
        <div className="liveRow">
          <select
            aria-label="Practice situation"
            value={scene}
            disabled={busy}
            onChange={(e) => {
              reset();
              choose(e.target.value);
            }}
          >
            {scenes.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button disabled={busy} onClick={() => defer(!later)}>
            Corrections · {later ? "At review" : "As we go"}
          </button>
        </div>
      </details>
      {history.length > 0 && (
        <details>
          <summary>Recent turns ({history.length})</summary>
          {history.map((h, i) => (
            <div key={i}>
              <p>You · {h.user}</p>
              <p>Maya · {h.maya}</p>
            </div>
          ))}
        </details>
      )}
      {reply ? (
        <>
          <p className="yourLine">{last}</p>
          <p
            className={
              phase === "Speaking" && playing === "en-IN" ? "caption" : ""
            }
          >
            {reply.say}
          </p>
          {reply.telugu && (
            <details>
              <summary>తెలుగు · AI draft</summary>
              <p
                className={
                  phase === "Speaking" && playing === "te-IN" ? "caption" : ""
                }
                lang="te"
              >
                {reply.telugu}
              </p>
            </details>
          )}
          {student.maya.voice && (
            <>
              <div className="liveRow">
                {["en-IN", "te-IN"].map((code, i) => {
                  const text = i ? reply.telugu : reply.say;
                  return (
                    text &&
                    playing !== code && (
                      <button
                        key={code}
                        disabled={busy}
                        onClick={() => speak(code, text)}
                      >
                        {i ? "Hear Telugu" : "Hear English"}
                      </button>
                    )
                  );
                })}
              </div>
              {!busy && playing && clips[playing] && (
                <Voice
                  key={playback}
                  clip={clips[playing]}
                  auto
                  label="Replay"
                  onPhase={(v) =>
                    status((p) =>
                      v ? "Speaking" : p === "Speaking" ? "Ready" : p,
                    )
                  }
                />
              )}
            </>
          )}
          <Board key={last + reply.say} reply={reply} />
          <p>
            <strong>{reply.followUp}</strong>
          </p>
        </>
      ) : (
        <p>
          {scene === "Lesson"
            ? "Ask a question in English or Telugu. Try “Why do we say I went?”"
            : "Set the scene with an opening line or ask Maya to start."}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask();
        }}
      >
        <label>
          {transcribed
            ? "Check the transcript. Keep your original words, including mistakes."
            : "Your turn"}
          <textarea
            rows={2}
            maxLength={480}
            disabled={busy}
            value={question}
            onChange={(e) => edit(e.target.value)}
          />
        </label>
        {student.maya.voice && !transcribed && (
          <>
            <label>
              <input
                type="checkbox"
                disabled={busy}
                checked={consent}
                onChange={(e) => agree(e.target.checked)}
              />{" "}
              Allow synthetic audio to {student.maya.recognizer ?? "sarvam"} for
              transcription. No app recording saved. Provider retention may
              apply.
            </label>
            <label>
              <input
                type="checkbox"
                disabled={busy}
                checked={mixed}
                onChange={(e) => mix(e.target.checked)}
              />{" "}
              Mixed English and Telugu
            </label>
          </>
        )}
        <div className="liveRow">
          {phase === "Listening" ? (
            <button
              type="button"
              onClick={() => {
                if (rec.current?.state === "recording") rec.current.stop();
              }}
            >
              <Square size={16} /> Stop recording
            </button>
          ) : (
            !busy &&
            !transcribed &&
            student.maya.voice && (
              <button
                type="button"
                disabled={!!question || !consent}
                onClick={hear}
              >
                <Mic size={18} /> Speak · 19s
              </button>
            )
          )}
          {transcribed && !busy && (
            <button
              type="button"
              onClick={() => {
                confirm(false);
                edit("");
              }}
            >
              Discard
            </button>
          )}
          {busy ? (
            <button
              type="button"
              onClick={() => {
                cancel();
                status("Ready");
              }}
            >
              Cancel
            </button>
          ) : (
            <button
              type="submit"
              className="primary"
              disabled={!question.trim()}
            >
              <Send size={16} />
              {transcribed ? "Confirm and send" : "Ask Maya"}
            </button>
          )}
        </div>
      </form>
      <div className="liveRow">
        {history.length > 0 && (
          <button disabled={busy} onClick={() => ask(true)}>
            Review recent turns
          </button>
        )}
        <Link className="quiet" to="/studio">
          Pronunciation Studio
        </Link>
        <Link className="quiet" to={"/notebook?id=" + lesson}>
          Open lesson notes
        </Link>
      </div>
    </section>
  );
}

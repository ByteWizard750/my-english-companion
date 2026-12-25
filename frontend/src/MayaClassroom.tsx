import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Languages,
  RotateCcw,
} from "lucide-react";
import { Maya } from "./Maya";
import { LiveMaya } from "./LiveMaya";
import { useAccount } from "./account";
import "./mayaClass.css";

type DrillItem = {
  te: string;
  answer: string[];
  tiles: string[];
  hint1: string;
  hint2: string;
  verb: string;
};

const DRILLS: DrillItem[] = [
  {
    te: "నిన్న నేను మార్కెట్‌కి వెళ్లాను.",
    answer: ["I", "went", "to", "the market", "yesterday"],
    tiles: ["yesterday", "I", "go", "to", "went", "the market"],
    hint1: "Look at yesterday — is the action now, or then?",
    hint2: "The past of go starts with w _ _ _.",
    verb: "went",
  },
  {
    te: "ఆమె నిన్న రాత్రి అన్నం వండింది.",
    answer: ["She", "cooked", "rice", "last night"],
    tiles: ["rice", "She", "cook", "last night", "cooked"],
    hint1: "Last night is finished time — add -ed to the verb.",
    hint2: "Try: c o o k _ _.",
    verb: "cooked",
  },
  {
    te: "మేము నిన్న ఒక సినిమా చూశాము.",
    answer: ["We", "saw", "a film", "yesterday"],
    tiles: ["yesterday", "see", "We", "a film", "saw"],
    hint1: "Yesterday needs the past form of see.",
    hint2: "The past of see starts with s _ _.",
    verb: "saw",
  },
  {
    te: "అతను ఎనిమిదికి టిఫన్ తిన్నాడు.",
    answer: ["He", "ate", "breakfast", "at eight"],
    tiles: ["ate", "breakfast", "He", "eat", "at eight"],
    hint1: "This already happened — choose the past form of eat.",
    hint2: "The past of eat is a _ _.",
    verb: "ate",
  },
];

const STEP_LABELS = [
  "Rule card",
  "Fast drills",
  "Voice Q&A",
  "Free speaking",
  "Spaced review",
];

export function MayaClassroom() {
  const { student } = useAccount();
  const [step, setStep] = useState(0);
  const [showTe, setShowTe] = useState(
    student?.profile.mode === "Telugu-supported",
  );

  // Step 1 quick check
  const [checkChoice, setCheckChoice] = useState("");

  // Step 2 tile drills
  const [drillIdx, setDrillIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const [drillDone, setDrillDone] = useState(false);

  // Step 4 free speaking
  const [spokeDone, setSpokeDone] = useState(false);

  const drill = DRILLS[drillIdx];
  const remaining = drill.tiles.filter((t) => !placed.includes(t));

  function checkTiles() {
    const ok =
      placed.length === drill.answer.length &&
      placed.every((w, i) => w === drill.answer[i]);
    if (ok) {
      setDrillDone(true);
    } else {
      setMisses((m) => m + 1);
    }
  }

  function nextDrill() {
    if (drillIdx + 1 >= DRILLS.length) {
      setStep(2);
      return;
    }
    setDrillIdx((i) => i + 1);
    setPlaced([]);
    setMisses(0);
    setDrillDone(false);
  }

  const mayaSay = [
    "Yesterday, I went to the market. When something is finished, the verb changes.",
    "Build the English sentence from the Telugu clue. Tap each tile in order.",
    "Now let’s speak! Tap below and answer Maya out loud using yesterday’s verbs.",
    "Tell me about your last Sunday — morning, lunch, and evening. No hurry.",
    "Well done! This rule returns on days 1, 2, 4, 7, 14, and 30 so it sticks.",
  ][step];

  return (
    <div className="mcShell">
      <div className="mcTop">
        <Link className="quiet" to="/">
          <ArrowLeft size={16} /> Home
        </Link>
        <span>
          Simple Past · {step + 1} / {STEP_LABELS.length}
        </span>
        <button
          type="button"
          className="quiet"
          aria-pressed={showTe}
          onClick={() => setShowTe((v) => !v)}
        >
          <Languages size={16} /> <span lang="te">తెలుగు</span>
        </button>
      </div>

      <div className="mcDots" aria-hidden>
        {STEP_LABELS.map((lbl, i) => (
          <span
            key={lbl}
            className={i < step ? "done" : i === step ? "now" : ""}
          />
        ))}
      </div>

      <section className="mcStage">
        <Maya
          animated
          state={
            drillDone || step === 4
              ? "encouraging"
              : misses > 0
                ? "correcting"
                : "greeting"
          }
        />
        <div>
          <small>Maya · {STEP_LABELS[step]}</small>
          <h2>{mayaSay}</h2>
        </div>
      </section>

      {step === 0 && (
        <div className="mcBoard">
          <div className="mcBlocks">
            <span className="mcBlock sub">
              <small>Who</small>I
            </span>
            <span className="mcBlock verb">
              <small>Action</small>went
            </span>
            <span className="mcBlock obj">
              <small>Where</small>to the market
            </span>
            <span className="mcBlock time">
              <small>When</small>yesterday
            </span>
          </div>

          <div className="mcTimeline">
            <span>Past ← Now</span>
            <strong>go → went</strong>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
          >
            <div className="mcHint ok">
              <strong>Regular (+ed)</strong>
              <div>cook → cooked</div>
              <div>watch → watched</div>
            </div>
            <div className="mcHint">
              <strong>Irregular</strong>
              <div>go → went · eat → ate</div>
              <div>see → saw · buy → bought</div>
            </div>
          </div>

          {showTe && (
            <p className="mcTelugu" lang="te">
              జరిగిపోయిన పని చెప్పాలంటే verb మారుతుంది. go అయితే went.
            </p>
          )}

          <div>
            <strong>Which sentence is about yesterday?</strong>
            <div className="mcTiles" style={{ marginTop: 8 }}>
              {["I go to the market.", "I went to the market."].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={
                    "mcTile " +
                    (checkChoice === opt && opt.includes("went")
                      ? "placed"
                      : "")
                  }
                  onClick={() => setCheckChoice(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
            {checkChoice && (
              <p
                className={
                  "mcHint " + (checkChoice.includes("went") ? "ok" : "")
                }
                style={{ marginTop: 8 }}
              >
                {checkChoice.includes("went")
                  ? "Yes — went tells us it happened yesterday."
                  : "Look at the word yesterday — is that now, or then?"}
              </p>
            )}
          </div>

          <button className="mcCta" onClick={() => setStep(1)}>
            Start fast drills <ArrowRight size={18} />
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="mcBoard">
          <small>
            Drill {drillIdx + 1} of {DRILLS.length}
          </small>
          <p className="mcTelugu" lang="te">
            {drill.te}
          </p>

          <div className="mcAnswerLine" aria-label="Your sentence">
            {placed.length === 0 ? (
              <span style={{ color: "#7a6a8c" }}>Tap tiles below…</span>
            ) : (
              placed.map((t, i) => (
                <button
                  key={`${t}-${i}`}
                  type="button"
                  className="mcTile placed"
                  onClick={() =>
                    setPlaced(placed.filter((_, idx) => idx !== i))
                  }
                >
                  {t}
                </button>
              ))
            )}
          </div>

          <div className="mcTiles">
            {remaining.map((t) => (
              <button
                key={t}
                type="button"
                className="mcTile"
                disabled={drillDone}
                onClick={() => setPlaced([...placed, t])}
              >
                {t}
              </button>
            ))}
          </div>

          {drillDone ? (
            <div className="mcHint ok">
              <Check size={16} /> Yes — <strong>{drill.verb}</strong>.{" "}
              {drill.answer.join(" ")}.
            </div>
          ) : (
            misses > 0 && (
              <div className="mcHint">
                {misses === 1
                  ? drill.hint1
                  : misses === 2
                    ? drill.hint2
                    : `Try: ${drill.answer.join(" ")}.`}
              </div>
            )
          )}

          {drillDone ? (
            <button className="mcCta" onClick={nextDrill}>
              {drillIdx + 1 >= DRILLS.length
                ? "Move to Voice Q&A"
                : "Next drill"}{" "}
              <ArrowRight size={18} />
            </button>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="mcCta"
                disabled={placed.length === 0}
                onClick={checkTiles}
              >
                Check
              </button>
              <button
                className="mcCta secondary"
                onClick={() => {
                  setPlaced([]);
                  setMisses(0);
                }}
              >
                <RotateCcw size={16} /> Reset
              </button>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="mcBoard">
          <strong>Answer Maya aloud using past verbs</strong>
          <p style={{ margin: 0, color: "#58466d" }}>
            Try: “What did you do yesterday?” · “Where did you go?” · “What did
            you eat for lunch?”
          </p>
          <LiveMaya lesson="1.7.3" voiceFirst />
          <button className="mcCta" onClick={() => setStep(3)}>
            Go to free speaking <ArrowRight size={18} />
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="mcBoard">
          <strong>Tell me about your last Sunday</strong>
          <div className="mcBlocks">
            {["morning", "lunch", "evening"].map((k) => (
              <span key={k} className="mcBlock time">
                {k}
              </span>
            ))}
          </div>
          {spokeDone ? (
            <div className="mcHint ok">
              Lovely effort. Maya saves your best past-tense sentences into your
              Notebook for review.
            </div>
          ) : (
            <LiveMaya lesson="1.7.3" conversation />
          )}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              className="mcCta"
              onClick={() => {
                setSpokeDone(true);
                setStep(4);
              }}
            >
              Finish speaking &amp; see review <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mcBoard">
          <strong>Spaced review booked</strong>
          <p style={{ margin: 0 }}>
            This rule will come back in short warm-up packs on:
          </p>
          <div className="mcBlocks">
            {["Day 1", "Day 2", "Day 4", "Day 7", "Day 14", "Day 30"].map(
              (d) => (
                <span key={d} className="mcBlock obj">
                  {d}
                </span>
              ),
            )}
          </div>
          <Link className="mcCta" to="/quiz">
            Try today’s 5-question quiz <ArrowRight size={18} />
          </Link>
          <Link className="mcCta secondary" to="/">
            Back to Home
          </Link>
        </div>
      )}
    </div>
  );
}

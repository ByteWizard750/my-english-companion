import { useState } from "react";
import {
  Sunrise,
  Coffee,
  Bus,
  CookingPot,
  Refrigerator,
  Utensils,
  Heater,
  Slice,
  Disc3,
  Amphora,
  ShoppingBasket,
  Droplets,
  ConciergeBell,
  RefreshCw,
} from "lucide-react";
import { kitchen, type Lesson, topics } from "./course";
import { Listen } from "./ui";
const icons = [
  Heater,
  CookingPot,
  Utensils,
  Slice,
  Disc3,
  Refrigerator,
  Amphora,
  ShoppingBasket,
  Droplets,
  ConciergeBell,
];
export function Picture({ i }: { i: number }) {
  const Icon = icons[i];
  return (
    <svg aria-hidden className="utensil" viewBox="0 0 60 60">
      {i === 2 ? (
        <path fill="currentColor" d="M26 28a10 13 0 1 1 8 0L33 54h-6Z" />
      ) : i === 3 ? (
        <path fill="currentColor" d="M8 38Q12 21 36 21V30H55V37H35V31Z" />
      ) : i === 9 ? (
        <path
          stroke="currentColor"
          strokeWidth="4"
          d="M5 25Q8 55 39 35L42 25H5M42 27L59 17"
        />
      ) : i === 8 ? (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          d="M4 20H30Q48 20 48 35M20 20V9M11 9H29M48 41V48"
        />
      ) : (
        <Icon x="8" y="8" width="44" height="44" />
      )}
    </svg>
  );
}
export function Pantry() {
  const [i, set] = useState(0),
    [open, flip] = useState(false);
  return (
    <>
      <div className="pantry">
        {kitchen.map(([word], j) => (
          <button
            type="button"
            aria-pressed={j === i}
            key={word}
            onClick={() => {
              set(j);
              flip(false);
            }}
          >
            <Picture i={j} />
            {word}
          </button>
        ))}
      </div>
      <button className="hint" onClick={() => flip(!open)}>
        <span key={String(open)}>{open ? kitchen[i][1] : kitchen[i][2]}</span> ·
        Flip
      </button>
      <Listen text={kitchen[i][2]} />
    </>
  );
}
export function Blocks({ l }: { l: Lesson }) {
  return (
    <div className="blocks">
      {l.blocks.map((s, i) => (
        <div key={s + i}>
          <small>{l.labels[i]}</small>
          {s}
        </div>
      ))}
    </div>
  );
}
export function Morning({ past }: { past: boolean }) {
  const [step, choose] = useState(0),
    [swap, toggle] = useState(false);
  const scenes = [
    { icon: Sunrise, action: ["wake", "wakes", "woke"], end: "up at six" },
    { icon: Coffee, action: ["drink", "drinks", "drank"], end: "tea" },
    { icon: Bus, action: ["take", "takes", "took"], end: "the bus to work" },
  ];
  const { icon: Icon, action, end } = scenes[step];
  const subject = past ? "She" : swap ? "She" : "I";
  const word = action[past ? (swap ? 1 : 2) : Number(swap)];
  const when = past && !swap ? "Yesterday" : "Every morning";
  return (
    <details className="morning">
      <summary>Mini story · A morning in three scenes</summary>
      <div className="bank">
        {scenes.map(({ icon: Symbol }, i) => (
          <button
            key={i}
            aria-label={["Wake up", "Breakfast", "Commute"][i]}
            aria-pressed={step === i}
            onClick={() => choose(i)}
          >
            <Symbol /> {["Wake up", "Breakfast", "Commute"][i]}
          </button>
        ))}
      </div>
      <div key={step} className="storyBeat">
        <Icon size={40} />
        <p aria-live="polite">
          {when}, {subject === "She" ? "she" : subject}{" "}
          <mark key={word}>{word}</mark> {end}.
        </p>
      </div>
      <button className="quiet" onClick={() => toggle(!swap)}>
        {past
          ? swap
            ? "Move to yesterday"
            : "Make it a habit"
          : swap
            ? "Switch to I"
            : "Switch to she"}
      </button>
      <Listen
        text={when + ", " + subject + " " + word + " " + end + "."}
        label="Hear the scene"
      />
    </details>
  );
}
export function Board({ l }: { l: Lesson }) {
  const [time, set] = useState(l.id === "G10" ? 0 : 1),
    [count, replay] = useState(0),
    [example, more] = useState(-1);
  const tense = ["G5", "G10"].includes(l.id);
  const sentence = [
    "I cooked rice yesterday.",
    "I cook rice every day.",
    "I’ll cook rice tomorrow.",
  ][time];
  return (
    <>
      <div className="blackboard" key={count}>
        <div className="between">
          <b>On the board</b>
          <button
            aria-label="Replay explanation"
            onClick={() => replay(count + 1)}
          >
            <RefreshCw />
          </button>
        </div>
        <Blocks l={l} />
        {tense ? (
          <>
            <div className="timeline">
              {["Past", "Present", "Future"].map((label, j) => (
                <button
                  aria-pressed={j === time}
                  key={label}
                  onClick={() => set(j)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="rail" aria-hidden>
              <i style={{ left: time * 33.33 + 16.66 + "%" }} />
            </div>
            <div className="example" key={time}>
              <span aria-live="polite">
                I <mark>{["cooked", "cook", "will cook"][time]}</mark> rice{" "}
                {["yesterday", "every day", "tomorrow"][time]}.
              </span>
              <Listen text={sentence} />
            </div>
            <div className="compare">
              {l.id === "G10"
                ? "go → went • eat → ate • see → saw"
                : "I drink → she drinks • we go → he goes"}
            </div>
          </>
        ) : l.id === "VW" ? (
          <div className="contrast">
            {["/v/ · teeth on lip", "/w/ · round lips"].map((s, i) => (
              <div key={s}>
                <svg viewBox="0 0 100 60" aria-hidden>
                  <ellipse
                    cx="50"
                    cy="30"
                    rx={i ? 24 : 44}
                    ry="22"
                    fill="#bb5951"
                  />
                  <ellipse
                    cx="50"
                    cy="30"
                    rx={i ? 12 : 34}
                    ry={i ? 13 : 7}
                    fill="#48272e"
                  />
                  {!i && (
                    <path fill="white" d="M22 23Q50 15 78 23V33Q50 38 22 33Z" />
                  )}
                </svg>
                {s}
              </div>
            ))}
          </div>
        ) : (
          <Contrast l={l} />
        )}
      </div>
      {l.id === "K1" && <Pantry />}
      <p>{l.rule}</p>
      {tense && <Morning past={l.id === "G10"} />}
      <div className="bank">
        <Listen
          text={l.blocks.join(" ") + ". " + l.rule}
          label="Hear the rule"
        />
        <button
          className="quiet"
          onClick={() => more((example + 1) % l.examples.length)}
        >
          Another example
        </button>
      </div>
      {example >= 0 && (
        <div className="hint">
          {l.examples[example]}
          <Listen text={l.examples[example]} />
        </div>
      )}
    </>
  );
}
export function Foundations({ l }: { l: Lesson }) {
  const prior = topics.filter((t) =>
    topics.find((x) => x.id === l.id)?.requires.includes(t.id),
  );
  return (
    <details>
      <summary>Review the building blocks</summary>
      {prior.map((t) => (
        <p key={t.id}>
          {t.id} · {t.title} —{" "}
          {
            (
              {
                G2: "I am, she is, they are.",
                G3: "One cup, two cups. Water takes a measure, like a glass of water.",
                G5: "I work, she works. They go, he goes.",
                G6: "She likes tea → Does she like tea?",
                G8: "You are reading → Are you reading?",
              } as Record<string, string>
            )[t.id]
          }
        </p>
      ))}
      <Blocks l={l} />
      <p>{l.rule}</p>
    </details>
  );
}
const comparisons: Record<string, [string, string, string][]> = {
  G4: [
    ["New", "I found a key.", "a key"],
    ["Known", "The key opens this door.", "the key"],
    ["Sound", "It took an hour.", "an hour"],
  ],
  G7: [
    ["In", "The cup is in the box.", "in June"],
    ["On", "The cup is on the box.", "on Monday"],
    ["At", "Meet me at the door.", "at six"],
  ],
  G9: [
    ["Statement", "She likes tea.", "likes"],
    ["Yes / no", "Does she like tea?", "does + like"],
    ["Detail", "What does she like?", "what + does + she + like"],
  ],
  G14: [
    ["One", "The box of apples is full.", "box → is"],
    ["Several", "The boxes of fruit are full.", "boxes → are"],
    ["Everyone", "Everyone is ready.", "everyone → is"],
  ],
};
function Contrast({ l }: { l: Lesson }) {
  const [index, select] = useState(0);
  const items = comparisons[l.id];
  if (!items) return <div className="compare">{l.examples[0]}</div>;
  const [, line, pair] = items[index];
  return (
    <>
      <div className="timeline">
        {items.map(([label], j) => (
          <button
            key={label}
            aria-pressed={index === j}
            onClick={() => select(j)}
          >
            {label}
          </button>
        ))}
      </div>
      <div key={index} className="compare diagram" aria-live="polite">
        {l.id === "G7" && (
          <svg width="90" height="66" viewBox="0 0 90 66" aria-hidden>
            <path
              d={index === 2 ? "M42 62V8H85V62Z" : "M12 29H77V62H12Z"}
              fill="#547e7b"
              stroke="#b2e6e1"
              strokeWidth="2"
            />
            <g
              transform={
                ["translate(31 37)", "translate(31 9)", "translate(12 42)"][
                  index
                ]
              }
            >
              <path d="M0 1H20V12Q20 19 10 19T0 12Z" fill="#ffdc92" />
              <circle
                cx="21"
                cy="8"
                r="5"
                stroke="#ffdc92"
                strokeWidth="3"
                fill="none"
              />
            </g>
          </svg>
        )}
        <strong>{pair}</strong>
        <span>{line}</span>
        <Listen text={line} />
      </div>
    </>
  );
}

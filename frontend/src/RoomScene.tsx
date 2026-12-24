import { useState } from "react";
import { Voice } from "./Voice";
const objects = [
  ["sofa", "The sofa is between the lamp and the plant."],
  ["lamp", "The lamp is on the left of the sofa."],
  ["clock", "The clock is above the sofa."],
  ["plant", "The plant is on the right of the sofa."],
];
export function RoomScene() {
  const [focus, choose] = useState(0);
  return (
    <div className="apartment">
      <h2>Look around the room</h2>
      <p>
        Find the object above the sofa. Tap each object to compare positions.
      </p>
      <svg
        viewBox="0 0 360 210"
        role="group"
        aria-label="Living room with a sofa in the centre, a floor lamp to the left, a plant to the right and a clock above."
      >
        <rect width="360" height="210" fill="#f7d8b4" />
        <path d="M0 161H360V210H0" fill="#c9916e" />
        <ellipse cx="175" cy="181" rx="134" ry="20" fill="#efb68f" />
        <g stroke="#463151" strokeWidth="6">
          <path d="M37 174V78 M18 174H56 M103 178V150 M250 178V150" />
        </g>
        <path d="M20 39H54L70 88H4Z" fill="#fffbcc" />
        <rect x="84" y="84" width="190" height="79" rx="20" fill="#684279" />
        <rect x="71" y="113" width="217" height="54" rx="13" fill="#885a99" />
        <rect x="95" y="124" width="168" height="29" rx="12" fill="#c29ac5" />
        <rect
          x="103"
          y="96"
          width="40"
          height="33"
          rx="8"
          fill="#efaa63"
          transform="rotate(-15 120 111)"
        />
        <circle
          cx="180"
          cy="43"
          r="26"
          fill="#fff5eb"
          stroke="#553950"
          strokeWidth="6"
        />
        <path
          stroke="#52274c"
          strokeWidth="4"
          d="M180 23V43L193 51"
          fill="none"
        />
        <path
          fill="#326656"
          d="M319 145Q269 136 289 89Q312 92 319 145Q339 92 354 96Q363 130 319 145M320 140Q292 64 321 55Q341 70 320 140"
        />
        <path fill="#bd593a" d="M296 136H346L339 180H303Z" />
        {objects.map(([name], i) => (
          <foreignObject
            key={name}
            x={[145, 4, 146, 287][i]}
            y={[110, 42, 8, 93][i]}
            width="70"
            height="66"
          >
            <button
              aria-pressed={focus === i}
              aria-label={String(i + 1) + " " + name}
              onClick={() => choose(i)}
            >
              {i + 1}
            </button>
          </foreignObject>
        ))}
      </svg>
      <div className="choices">
        {objects.map(([name], i) => (
          <button
            key={name}
            aria-pressed={focus === i}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{objects[focus][1]}</p>
      <Voice clip={"1.4.3-w" + focus} label="Listen to the word" />
    </div>
  );
}

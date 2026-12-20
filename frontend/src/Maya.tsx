import { useId } from "react";
export type Mood =
  | "explaining"
  | "correcting"
  | "idle"
  | "greeting"
  | "listening"
  | "thinking"
  | "speaking"
  | "encouraging"
  | "celebrating"
  | "paused"
  | "recovery";
export function Maya({ state = "idle" }: { state?: Mood }) {
  const id = useId(),
    paint = (k: string) => "url(#" + id + k + ")";
  return (
    <svg
      className={"maya " + state}
      viewBox="0 0 320 310"
      role="img"
      aria-label={"Maya · " + state}
    >
      <defs>
        {Object.entries({
          hair: ["#4c3733", "#2e2228", "#181b24"],
          skin: ["#edb08a", "#cf8159", "#94442d"],
          lip: ["#f36e68", "#c13346", "#8f2037"],
          shirt: ["#faf0d3", "#e5ae59", "#b46825"],
          iris: ["#190d23", "#50242b", "#bf6a32"],
        }).map(([key, c]) => (
          <linearGradient
            key={key}
            id={id + key}
            x2={key === "iris" ? 0 : ".38"}
            y2="1"
          >
            <stop stopColor={c[0]} />
            <stop offset=".65" stopColor={c[1]} />
            <stop offset="1" stopColor={c[2]} />
          </linearGradient>
        ))}
        <radialGradient id={id + "blush"}>
          <stop stopColor="#e84b47" stopOpacity=".6" />
          <stop offset="1" stopColor="#ff9172" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        fill={paint("hair")}
        d="M70 248C32 213 90 170 83 120Q70 12 153 13Q230 2 239 109C235 183 298 192 245 261Z"
      />
      <path
        fill={paint("skin")}
        d="M134 152L128 211L84 234L130 319H213L233 231L191 211L184 151Z"
      />
      <path fill="#8c4332" opacity=".6" d="M134 164L130 213Q161 215 187 180Z" />
      <path fill="#f6e8cf" d="M95 238Q150 330 223 235L217 322H99" />
      <path
        stroke="#ffdc92"
        fill="none"
        strokeWidth="2"
        d="M126 210Q154 281 194 210"
      />
      <circle cx="158" cy="248" r="5" fill="#f9d980" />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(320 0) scale(-1 1)" : ""}>
          <path fill="#1e343f" d="M129 204L44 238Q16 245 4 315H156Z" />
          <path fill="#37545c" d="M129 196L82 228L101 238L79 248L153 314Z" />
          <path fill="#13242e" d="M53 271L58 315H49Z" />
          <path
            stroke="#806054"
            strokeWidth="2"
            opacity=".4"
            fill="none"
            d="M91 119Q105 165 76 193T67 226"
          />
        </g>
      ))}
      <g className="head">
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(320 0) scale(-1 1)" : ""}>
            <ellipse cx="97" cy="123" rx="10" ry="17" fill={paint("skin")} />
            <circle cx="96" cy="139" r="5" fill="#ffde91" />
            <path
              d="M96 144Q82 167 96 167Q110 167 96 144"
              fill={paint("shirt")}
            />
          </g>
        ))}
        <path
          fill={paint("skin")}
          d="M95 90Q96 27 160 28Q226 27 225 102L215 151Q212 166 183 187Q159 205 136 186Q106 163 104 150Z"
        />
        <path
          fill="#ffe3c3"
          opacity=".22"
          d="M105 87Q152 77 178 44L209 92L211 132L188 141L177 179Q160 189 143 178L131 144L109 138Z"
        />
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(320 0) scale(-1 1)" : ""}>
            <ellipse cx="127" cy="135" rx="24" ry="13" fill={paint("blush")} />
            <path
              className="brow"
              fill="#40221e"
              d="M108 95Q122 82 146 93L147 98Q121 90 108 95"
            />
            <path
              fill="#a45139"
              opacity=".4"
              d="M112 109Q122 93 145 106L150 114Z"
            />
            <g className="eye">
              <path
                fill="#fff5df"
                d="M113 110Q131 96 146 112Q129 121 113 110"
              />
              <circle cx="131" cy="110" r="7" fill={paint("iris")} />
              <circle
                className="pupil"
                cx="131"
                cy="110"
                r="4.5"
                fill="#241520"
              />
              <circle cx={i ? 134 : 128} cy="107" r="2.1" fill="white" />
              <path
                fill="#301a21"
                d="M108 104L115 106Q131 96 147 112Q133 101 114 112Z"
              />
            </g>
            <path
              d="M100 101Q127 93 154 102Q155 135 124 129Q106 128 104 106Z"
              fill="#f5edff"
              fillOpacity=".055"
              stroke="#382526"
              strokeWidth="2.8"
            />
            <path
              stroke="#fff"
              opacity=".37"
              strokeWidth="2"
              d="M110 104L118 102"
            />
          </g>
        ))}
        <path
          d="M154 105Q160 101 166 105"
          stroke="#442528"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M157 111Q156 124 152 130L160 135L169 131"
          stroke="#af6041"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M149 132Q155 130 157 134M163 134Q168 130 171 132"
          stroke="#81402c"
          strokeWidth="2"
        />
        <g className="mouth">
          <path
            fill="#a23338"
            d="M134 149Q154 145 160 148Q168 145 186 149Q160 177 134 149"
          />
          <path fill="#6e2624" d="M135 149Q160 155 185 149Q160 168 135 149" />
          <path fill="#fff7e6" d="M139 150Q160 154 181 150Q160 161 139 150" />
        </g>
        <path
          fill={paint("hair")}
          d="M97 119C53 43 133 -11 180 17C228 8 252 78 223 114Q219 72 181 42C162 76 99 65 97 119"
        />
        <path
          stroke="#745247"
          fill="none"
          opacity=".5"
          strokeWidth="2"
          d="M95 76Q110 12 170 26M97 84Q126 41 164 41M186 28Q223 33 229 80M110 73Q163 61 173 40"
        />
      </g>
    </svg>
  );
}

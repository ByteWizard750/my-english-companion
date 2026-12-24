export function Scene({ shop }: { shop: boolean }) {
  return (
    <svg className="scene" viewBox="0 0 150 136" aria-hidden>
      <circle cx="75" cy="67" r="64" fill="#ffffff20" />
      <ellipse cx="78" cy="122" rx="66" ry="7" fill="#230a482f" />
      {shop ? (
        <g>
          <rect x="24" y="44" width="105" height="76" rx="6" fill="#ffe5ae" />
          <path fill="#622c57" d="M33 55h48v43H33zM89 55h30v65H89z" />
          <path fill="#ffe7a4" d="M12 41L29 12H123L140 41Z" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              fill={i % 2 ? "#fff4d8" : "#ff7955"}
              d={"M" + (12 + i * 16) + " 41h16v4a8 8 0 0 1 -16 0Z"}
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              fill="#ff7955"
              d={"M" + (12 + i * 32) + " 41h16L" + (41 + i * 23.5) + " 12h-12Z"}
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={39 + i * 12}
              cy="86"
              r="7"
              fill={i % 2 ? "#ffb32a" : "#84d597"}
            />
          ))}
        </g>
      ) : (
        <g>
          <path fill="#ddccff" d="M10 120V55h30v65m55 0V25h32v95" />
          <path fill="#ffc47b" d="M26 119V80L70 52l39 28v39" />
          <path fill="#5b3284" d="M58 120V91a11 11 0 0 1 22 0v29" />
          <path
            stroke="#fe7950"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            d="M20 83L70 50l43 33"
          />
          <path
            fill="white"
            d="M31 8h44q18 0 18 18T75 44H56L41 54V44H31a18 18 0 0 1 0-36"
          />
          {[33, 53, 73].map((x) => (
            <circle key={x} cx={x} cy="26" r="5" fill="#6636de" />
          ))}
        </g>
      )}
      <path stroke="#523062" strokeWidth="5" d="M130 85v38" />
      <ellipse cx="130" cy="85" rx="14" ry="23" fill="#51dab5" />
      <path fill="#ffdf7e" d="M139 3l3 10 8 4-8 3-3 10-4-10-8-3 8-4Z" />
    </svg>
  );
}

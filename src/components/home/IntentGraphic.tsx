/**
 * Abstract hero composition: scattered audience signals converge into a single
 * point of intent, then leave as one rising performance path.
 * Pure SVG + CSS animation, no data is represented.
 */

const signals: Array<[number, number]> = [
  [40, 92], [78, 150], [34, 214], [96, 248], [52, 300], [88, 356], [40, 420],
  [138, 120], [150, 196], [128, 300], [152, 382], [196, 160], [204, 340], [180, 250],
];

const focus = { x: 300, y: 262 };

function curveTo([x, y]: [number, number]) {
  const c1x = x + (focus.x - x) * 0.55;
  return `M${x} ${y} C ${c1x} ${y}, ${focus.x - 60} ${focus.y}, ${focus.x} ${focus.y}`;
}

const performancePath = `M${focus.x} ${focus.y} L 352 236 L 384 244 L 420 196 L 452 204 L 486 140 L 520 92`;

export function IntentGraphic() {
  return (
    <div className="relative aspect-[560/520] w-full">
      {/* frame */}
      <div className="absolute inset-0 border border-line bg-ink-900/60" />
      <div className="absolute inset-0 bg-dots mask-radial opacity-70" />
      {(["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"] as const).map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} size-3 border-gold`}>
          <span
            className={`absolute size-3 ${pos.includes("left") ? "border-l" : "border-r"} ${
              pos.includes("top") ? "border-t" : "border-b"
            } border-gold`}
          />
        </span>
      ))}

      <svg
        viewBox="0 0 560 520"
        className="absolute inset-0 size-full"
        role="img"
        aria-label="Abstract illustration: many audience signals converge into a single point of intent and continue as one rising performance line."
      >
        <defs>
          <linearGradient id="rise" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0" stopColor="#DFAF26" />
            <stop offset="1" stopColor="#F5C542" />
          </linearGradient>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#F5C542" stopOpacity="0.18" />
            <stop offset="1" stopColor="#F5C542" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* vertical guide lines */}
        {[300, 384, 452, 520].map((x) => (
          <line key={x} x1={x} x2={x} y1={60} y2={470} stroke="#303237" strokeDasharray="2 6" />
        ))}

        {/* converging signal curves */}
        {signals.map((point, i) => (
          <path
            key={`c-${i}`}
            d={curveTo(point)}
            fill="none"
            stroke={i % 4 === 0 ? "#F5C542" : "#5A5D63"}
            strokeOpacity={i % 4 === 0 ? 0.7 : 0.55}
            strokeWidth="1"
            className="animate-flow"
            style={{ animationDelay: `${i * -0.17}s` }}
          />
        ))}

        {signals.map(([x, y], i) => (
          <circle key={`s-${i}`} cx={x} cy={y} r={i % 4 === 0 ? 4 : 3} fill={i % 4 === 0 ? "#F5C542" : "#A5A7AA"} />
        ))}

        {/* performance area + path */}
        <path d={`${performancePath} L 520 470 L ${focus.x} 470 Z`} fill="url(#area)" />
        <path
          d={performancePath}
          pathLength={1}
          fill="none"
          stroke="url(#rise)"
          strokeWidth="3"
          strokeLinejoin="round"
          className="animate-draw"
          style={{ animationDelay: "0.4s" }}
        />
        {[
          [384, 244],
          [452, 204],
          [520, 92],
        ].map(([x, y]) => (
          <g key={`${x}`}>
            <rect x={x - 5} y={y - 5} width="10" height="10" fill="#101113" stroke="#F5C542" strokeWidth="2" />
          </g>
        ))}

        {/* focal point */}
        <circle cx={focus.x} cy={focus.y} r="16" fill="none" stroke="#F5C542" className="animate-pulse-ring" />
        <circle cx={focus.x} cy={focus.y} r="16" fill="#101113" stroke="#F5C542" strokeWidth="2" />
        <circle cx={focus.x} cy={focus.y} r="5" fill="#F5C542" />

        {/* labels */}
        <g fontFamily="var(--font-jetbrains), monospace" fontSize="10" letterSpacing="2" fill="#A5A7AA">
          <text x="34" y="52">AUDIENCE SIGNALS</text>
          <text x={focus.x - 30} y={focus.y + 46} fill="#F5C542">
            INTENT
          </text>
          <text x="406" y="52">PERFORMANCE</text>
          <text x="34" y="490">01 · UNDERSTAND</text>
          <text x="200" y="490">02 · CONNECT</text>
          <text x="330" y="490">03 · OPTIMIZE</text>
          <text x="462" y="490">04 · SCALE</text>
        </g>
      </svg>
    </div>
  );
}

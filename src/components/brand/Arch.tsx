/** The Lead Keystone arch: four services on the left, four markets on the right, one keystone. */

const CX = 560;
const CY = 550;
const KEY_HALF = 8;
const STONES = 4;
const SWEEP = (90 - KEY_HALF) / STONES;

const services = ["Lead generation", "Media buying", "Native ads", "First-party email"];
const markets = ["Personal loans", "Auto insurance", "Financial services", "Consumer brands"];

/** Greens lighten toward the keystone. */
const tones = ["#2b5d4a", "#265544", "#214c3d", "#1c4336"];

const round = (value: number) => Math.round(value * 100) / 100;

function point(radius: number, degrees: number) {
  const a = (degrees * Math.PI) / 180;
  return `${round(CX + radius * Math.sin(a))} ${round(CY - radius * Math.cos(a))}`;
}

function wedge(outer: number, inner: number, from: number, to: number) {
  return `M${point(outer, from)} A${outer} ${outer} 0 0 1 ${point(outer, to)} L${point(inner, to)} A${inner} ${inner} 0 0 0 ${point(inner, from)} Z`;
}

const stones = [-1, 1].flatMap((side) =>
  Array.from({ length: STONES }, (_, i) => {
    const near = KEY_HALF + i * SWEEP;
    const far = near + SWEEP;
    const mid = side * (near + SWEEP / 2);
    return {
      label: (side < 0 ? services : markets)[i],
      path: side < 0 ? wedge(520, 412, -far, -near) : wedge(520, 412, near, far),
      fill: tones[i],
      transform: `translate(${point(466, mid)}) rotate(${round(mid)})`,
    };
  }),
);

export function Arch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1120 650"
      className={`overflow-visible ${className ?? ""}`}
      role="img"
      aria-label={`An arch of stones held by a keystone. One side carries ${services.join(", ")}. The other carries ${markets.join(", ")}.`}
    >
      <g stroke="#0f2a23" strokeWidth="6" strokeLinejoin="round">
        {stones.map((stone) => (
          <path key={stone.label} d={stone.path} fill={stone.fill} />
        ))}
        <rect x="40" y="550" width="108" height="104" fill="#17392f" />
        <rect x="972" y="550" width="108" height="104" fill="#17392f" />
        <path d={wedge(544, 392, -KEY_HALF, KEY_HALF)} fill="#f0b27a" className="set-stone" />
      </g>
      <g className="hidden fill-stone font-sans text-[17px] font-medium lg:block" textAnchor="middle" dominantBaseline="central">
        {stones.map((stone) => (
          <text key={stone.label} transform={stone.transform}>
            {stone.label}
          </text>
        ))}
      </g>
    </svg>
  );
}

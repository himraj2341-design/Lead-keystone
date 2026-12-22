import type { ReactElement } from "react";
import type { FocusVisualKind } from "@/lib/focuses";

/** Small abstract compositions that accompany each capability. Decorative only. */

function EmailVisual() {
  const rows = [
    { tag: "A", w: "w-3/4", active: false },
    { tag: "B", w: "w-2/3", active: true },
    { tag: "A", w: "w-5/6", active: false },
    { tag: "C", w: "w-1/2", active: false },
    { tag: "B", w: "w-3/5", active: true },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6 sm:p-10">
      {rows.map((row, i) => (
        <div
          key={i}
          className={`flex items-center gap-4 border px-4 py-3 transition-transform duration-500 group-hover:translate-x-1 ${
            row.active ? "border-gold/60 bg-ink-950" : "border-line bg-ink-900"
          }`}
          style={{ transitionDelay: `${i * 40}ms` }}
        >
          <span
            className={`flex size-7 shrink-0 items-center justify-center font-mono text-[11px] ${
              row.active ? "bg-gold text-ink-950" : "border border-line text-mute"
            }`}
          >
            {row.tag}
          </span>
          <span className="flex-1 space-y-1.5">
            <span className={`block h-1.5 ${row.w} ${row.active ? "bg-paper/70" : "bg-line"}`} />
            <span className="block h-1.5 w-1/3 bg-line" />
          </span>
        </div>
      ))}
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Segment B · Opted-in · Matched offer</p>
    </div>
  );
}

function NativeVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-6 sm:p-10">
      {[0, 1, 2, 3].map((i) => {
        const sponsored = i === 1;
        return (
          <div
            key={i}
            className={`flex flex-col border p-3 ${sponsored ? "border-gold/60 bg-ink-950" : "border-line bg-ink-900"}`}
          >
            <div className={`aspect-[4/3] w-full ${sponsored ? "bg-diagonal bg-gold/10" : "bg-ink-800"}`} />
            <span className={`mt-3 block h-1.5 w-5/6 ${sponsored ? "bg-paper/70" : "bg-line"}`} />
            <span className="mt-1.5 block h-1.5 w-1/2 bg-line" />
            {sponsored ? (
              <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-gold">Sponsored</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function MediaVisual() {
  const bars = [
    { label: "Channel A", before: 30, after: 46 },
    { label: "Channel B", before: 28, after: 22 },
    { label: "Channel C", before: 24, after: 20 },
    { label: "Channel D", before: 18, after: 12 },
  ];
  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Budget reallocation · illustrative</p>
      <div className="mt-6 space-y-5">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between font-mono text-[10px] text-mute">
              <span>{bar.label}</span>
            </div>
            <div className="relative mt-2 h-2 bg-ink-950">
              <span className="absolute inset-y-0 left-0 bg-line" style={{ width: `${bar.before * 2}%` }} />
              <span
                className="absolute inset-y-0 left-0 origin-left bg-gold transition-transform duration-700 ease-out-expo group-hover:scale-x-105"
                style={{ width: `${bar.after * 2}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-5 font-mono text-[10px] text-mute">
        <span className="flex items-center gap-2">
          <span className="size-2 bg-line" /> Initial plan
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 bg-gold" /> After optimization
        </span>
      </div>
    </div>
  );
}

function LeadsVisual() {
  const layers = [
    { w: 100, label: "Interested consumers" },
    { w: 78, label: "Relevant to offer" },
    { w: 56, label: "Meets advertiser criteria" },
    { w: 36, label: "Matched inquiry" },
  ];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 p-6 sm:p-10">
      {layers.map((layer, i) => (
        <div
          key={layer.label}
          className={`flex h-12 items-center justify-center border text-center font-mono text-[10px] uppercase tracking-[0.14em] ${
            i === layers.length - 1 ? "border-gold bg-gold text-ink-950" : "border-line bg-ink-900 text-mute"
          }`}
          style={{ width: `${layer.w}%` }}
        >
          <span className="px-2">{layer.label}</span>
        </div>
      ))}
    </div>
  );
}

const visuals: Record<FocusVisualKind, () => ReactElement> = {
  email: EmailVisual,
  native: NativeVisual,
  media: MediaVisual,
  leads: LeadsVisual,
};

export function FocusVisual({ kind }: { kind: FocusVisualKind }) {
  const Visual = visuals[kind];
  return (
    <div className="group relative h-full min-h-[320px] overflow-hidden border border-line bg-ink-800/50">
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-50 mask-radial" />
      <div aria-hidden="true" className="relative h-full">
        <Visual />
      </div>
    </div>
  );
}

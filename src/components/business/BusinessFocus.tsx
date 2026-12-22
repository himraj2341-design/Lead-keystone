import { Check, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn } from "@/components/ui/cn";
import type { Focus } from "@/lib/focuses";
import { FocusVisual } from "./FocusVisual";

function Disclaimer({ children }: { children: string }) {
  return (
    <p className="mt-10 flex gap-3 border-l-2 border-gold bg-ink-800/60 px-5 py-4 text-sm leading-relaxed text-mute">
      <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Channel-style capability: text beside an abstract visual, points as a checklist. */
function SplitFocus({ focus }: { focus: Focus }) {
  const titleId = `${focus.id}-title`;
  return (
    <section id={focus.id} aria-labelledby={titleId} className="relative scroll-mt-24 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={cn("lg:col-span-7", focus.reverse && "lg:order-2")}>
          <Reveal>
            <Eyebrow index={focus.index}>{focus.group}</Eyebrow>
            <h2
              id={titleId}
              className="mt-6 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
            >
              {focus.title}
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-paper/90">{focus.lead}</p>
            <p className="mt-4 text-base leading-relaxed text-mute sm:text-[17px]">{focus.body}</p>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {focus.points.map((point, i) => (
              <Reveal as="li" key={point.title} delay={(i % 2) * 80} className="flex gap-4 border-t border-line py-5">
                <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h3 className="font-bold tracking-tight">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{point.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          {focus.note ? <Disclaimer>{focus.note}</Disclaimer> : null}
        </div>

        <Reveal delay={120} className={cn("lg:col-span-5", focus.reverse && "lg:order-1")}>
          <div className="lg:sticky lg:top-28">
            {focus.visual ? <FocusVisual kind={focus.visual} /> : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Vertical-style capability: oversized index, statement header and a ledger of points. */
function LedgerFocus({ focus }: { focus: Focus }) {
  const titleId = `${focus.id}-title`;
  return (
    <section id={focus.id} aria-labelledby={titleId} className="relative scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span aria-hidden="true" className="text-outline block text-[clamp(5rem,12vw,9rem)] font-extrabold leading-none tracking-[-0.06em]">
              {focus.index}
            </span>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">{focus.group}</p>
            <h2
              id={titleId}
              className="mt-3 text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.04em]"
            >
              {focus.title}
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 lg:pt-6">
            <p className="text-lg font-medium leading-relaxed text-paper/90">{focus.lead}</p>
            <p className="mt-4 text-base leading-relaxed text-mute sm:text-[17px]">{focus.body}</p>
            {focus.note ? <Disclaimer>{focus.note}</Disclaimer> : null}
          </Reveal>
        </div>

        <ol
          className={cn(
            "mt-14 grid gap-px border border-line bg-line sm:grid-cols-2",
            focus.points.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
          )}
        >
          {focus.points.map((point, i) => (
            <Reveal
              as="li"
              key={point.title}
              delay={i * 70}
              className="group bg-ink-950 p-6 transition-colors duration-300 hover:bg-ink-900"
            >
              <span className="font-mono text-xs text-mute transition-colors group-hover:text-gold">
                {focus.index}.{i + 1}
              </span>
              <h3 className="mt-6 font-bold leading-snug tracking-tight">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{point.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function BusinessFocus({ focus }: { focus: Focus }) {
  return focus.layout === "ledger" ? <LedgerFocus focus={focus} /> : <SplitFocus focus={focus} />;
}

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IntentGraphic } from "./IntentGraphic";

const ticker = [
  "First-Party Email Marketing",
  "Native Advertising",
  "Performance Media Buying",
  "Consumer Lead Generation",
  "Personal Loan Acquisition",
  "Auto Insurance Leads",
  "Financial Services Marketing",
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-[76px] overflow-hidden pt-[76px]">
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-10 size-[560px] rounded-full bg-gold/10 blur-[140px]"
      />

      <Container className="relative grid gap-14 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-7 lg:pr-6">
          <p
            className="animate-rise flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute"
            style={{ animationDelay: "0ms" }}
          >
            <span className="inline-block size-1.5 bg-gold" aria-hidden="true" />
            Performance Marketing &amp; Customer Acquisition
          </p>

          <h1
            id="hero-title"
            className="animate-rise mt-8 text-[clamp(2.9rem,8vw,6.4rem)] font-extrabold leading-[0.94] tracking-[-0.05em]"
            style={{ animationDelay: "80ms" }}
          >
            Where Intent
            <br />
            Meets <span className="text-gold">Performance.</span>
          </h1>

          <p
            className="animate-rise mt-8 max-w-xl text-lg font-semibold leading-snug tracking-tight text-paper/90 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Turning consumer intent into measurable growth.
          </p>
          <p
            className="animate-rise mt-4 max-w-xl text-base leading-relaxed text-mute sm:text-[17px]"
            style={{ animationDelay: "220ms" }}
          >
            IntentVale plans and operates customer acquisition programs for advertisers and direct brands. We bring
            together performance media buying, first-party email, native advertising and consumer lead generation,
            and hold every program accountable to the outcomes our partners define.
          </p>

          <div
            className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "300ms" }}
          >
            <ButtonLink href="/business-focuses" size="lg">
              Explore Our Capabilities
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Partner With Us
            </ButtonLink>
          </div>
        </div>

        <div className="animate-rise lg:col-span-5 lg:self-center" style={{ animationDelay: "200ms" }}>
          <IntentGraphic />
        </div>
      </Container>

      <div className="relative border-y border-line bg-ink-900/70">
        <div className="flex overflow-hidden py-5" aria-label="Capabilities">
          <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10 motion-reduce:flex-wrap">
            {[...ticker, ...ticker].map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= ticker.length ? true : undefined}
                className="flex shrink-0 items-center gap-10 text-sm font-semibold uppercase tracking-[0.14em] text-mute"
              >
                {item}
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { Compass, Link2, SlidersHorizontal, TrendingUp, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

type Step = {
  name: string;
  summary: string;
  detail: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    name: "Understand",
    summary: "Understand advertiser objectives and audience requirements.",
    detail:
      "We document the target customer, eligibility requirements, geographic coverage, approved messaging, conversion events and cost targets. This brief becomes the reference point for every decision that follows.",
    icon: Compass,
  },
  {
    name: "Connect",
    summary: "Reach relevant audiences through strategic marketing channels.",
    detail:
      "We select the channel mix — media buying, native, email or lead generation — that fits the audience, then build the creative and consumer journeys that lead qualified prospects to the advertiser’s offer.",
    icon: Link2,
  },
  {
    name: "Optimize",
    summary: "Continuously improve campaigns and conversion performance.",
    detail:
      "Once live, performance is measured at each stage of the funnel. We test in structured cycles, reallocate budget toward stronger segments and remove sources that fall below agreed quality standards.",
    icon: SlidersHorizontal,
  },
  {
    name: "Scale",
    summary: "Build sustainable growth through performance-led execution.",
    detail:
      "When a program consistently meets its targets, we expand in measured increments — new inventory, adjacent audiences and additional channels — while monitoring quality at every step.",
    icon: TrendingUp,
  },
];

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Our approach"
          id="approach-title"
          align="split"
          title={
            <>
              Four stages from <Accent>intent to outcome.</Accent>
            </>
          }
          description="Every program follows a defined operating sequence. The stages run in order at launch and continuously thereafter: what we learn while optimizing and scaling feeds directly back into how we understand the audience."
        />

        <ol className="relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-0">
          {/* connecting rail */}
          <span aria-hidden="true" className="absolute left-[19px] top-2 bottom-2 w-px bg-line lg:hidden" />
          <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-line lg:block" />
          <span
            aria-hidden="true"
            className="absolute left-0 top-[19px] hidden h-px w-3/4 bg-gradient-to-r from-gold to-gold/0 lg:block"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal
                as="li"
                key={step.name}
                delay={i * 120}
                className="group relative grid grid-cols-[40px_1fr] gap-6 lg:block lg:pr-10"
              >
                <span className="relative z-10 flex size-10 items-center justify-center border border-line bg-ink-950 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink-950">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <div className="lg:mt-10">
                  <p className="font-mono text-xs text-mute">Step {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.04em]">
                    {step.name}
                  </h3>
                  <p className="mt-4 text-[15px] font-semibold leading-snug text-paper/90">{step.summary}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute">{step.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

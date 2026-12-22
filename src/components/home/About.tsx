import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  {
    title: "Intent-driven marketing",
    text: "Channel selection, messaging and timing are determined by what the consumer is trying to accomplish. We prioritize audiences with demonstrated interest over audiences that merely fit a demographic profile.",
  },
  {
    title: "Performance-oriented execution",
    text: "Success criteria are agreed before launch and expressed in the advertiser’s own terms. Spend, creative and placements are then evaluated against those criteria — not against impressions or clicks alone.",
  },
  {
    title: "Consumer-focused strategy",
    text: "Accurate messaging, clear disclosures and straightforward experiences protect the consumer and sustain response quality. We treat consumer trust as an operating requirement, not a courtesy.",
  },
  {
    title: "Strategic advertiser relationships",
    text: "We invest in understanding each advertiser’s products, eligibility rules, approved language and internal processes, so the audiences we deliver match the business that receives them.",
  },
  {
    title: "Continuous optimization",
    text: "Testing is built into day-to-day operations. Targeting, creative, landing experiences and budget allocation are reviewed on a fixed cadence and adjusted on the basis of evidence.",
  },
  {
    title: "Long-term partnership",
    text: "Acquisition programs improve as data and shared understanding accumulate. We structure relationships for continuity, with consistent points of contact and planning horizons measured in quarters, not weeks.",
  },
];

export function About() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden border-y border-line bg-ink-900 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/3 bg-diagonal opacity-60" />
      <Container className="relative">
        <SectionHeading
          index="02"
          eyebrow="About IntentVale"
          align="split"
          id="about-title"
          title={
            <>
              A disciplined philosophy for <Accent>modern acquisition.</Accent>
            </>
          }
          description="Performance marketing works best when relevance, measurement and accountability are designed in from the start rather than added later. These six principles govern how we plan programs, how we work with partners and how we make decisions once campaigns are live."
        />

        <ol className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 3) * 90}
              className="group relative border-t border-line py-10"
            >
              <span className="font-mono text-xs text-mute transition-colors group-hover:text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">{item.text}</p>
              <span
                aria-hidden="true"
                className="absolute top-[-1px] left-0 h-px w-0 bg-gold transition-all duration-700 ease-out-expo group-hover:w-full"
              />
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

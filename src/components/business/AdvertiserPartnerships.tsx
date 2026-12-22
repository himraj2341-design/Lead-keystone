import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow } from "@/components/ui/SectionHeading";

const partnerTypes = ["Advertisers", "Lending companies", "Insurance providers", "Direct brands"];

const pillars = [
  {
    title: "Partnership alignment",
    text: "Each engagement begins with structured onboarding: products and positioning, approved messaging and disclosures, compliance considerations and the internal teams we will coordinate with. Establishing this foundation early prevents friction once campaigns are live.",
  },
  {
    title: "Campaign objectives",
    text: "We agree on the primary conversion event — an application, a quote request, a qualified inquiry or a new customer — together with cost targets and volume expectations. These objectives become the benchmark for every optimization decision.",
  },
  {
    title: "Audience requirements",
    text: "Eligibility rules, geographic coverage, product fit and exclusions are documented and translated into targeting and qualification logic, so that every consumer we deliver is one the advertiser can serve.",
  },
  {
    title: "Performance measurement",
    text: "Tracking is configured and verified before launch, and results are reviewed jointly on an agreed schedule. Where an advertiser can share downstream outcomes, we use them to steer the program toward quality rather than volume alone.",
  },
  {
    title: "Long-term collaboration",
    text: "Acquisition programs improve over months, not days. We provide consistent points of contact, documented learnings and a standing test roadmap so that performance builds over time.",
  },
  {
    title: "Scalable acquisition strategies",
    text: "Once a program meets its targets, we identify responsible avenues for growth — additional channels, adjacent audiences and new creative approaches — introduced incrementally so quality holds as volume increases.",
  },
];

export function AdvertiserPartnerships() {
  return (
    <section id="partnerships" aria-labelledby="partnerships-title" className="relative scroll-mt-24 py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow index="09">Advertiser partnerships</Eyebrow>
            <h2
              id="partnerships-title"
              className="mt-6 text-[clamp(2.2rem,4.8vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.045em]"
            >
              Partnerships designed to <Accent>endure.</Accent>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-mute sm:text-[17px]">
              IntentVale works with advertisers, lending companies, insurance providers and direct brands under
              structured, transparent arrangements. Each partnership is built around the partner’s commercial
              objectives, audience criteria and brand standards, and is managed for continuity rather than short-term
              volume.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Partner types">
              {partnerTypes.map((type) => (
                <li key={type} className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
                  {type}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/contact" size="lg">
                Discuss a Partnership
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <ol className="relative lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-line" />
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.title} delay={60} className="group relative pb-12 pl-12 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex size-6 items-center justify-center border border-line bg-ink-950 transition-colors duration-300 group-hover:border-gold"
              >
                <span className="size-1.5 bg-mute transition-colors duration-300 group-hover:bg-gold" />
              </span>
              <p className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em]">{pillar.title}</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mute sm:text-base">{pillar.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

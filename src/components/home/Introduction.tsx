import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow } from "@/components/ui/SectionHeading";

const audiences = [
  "Lenders and personal finance providers",
  "Auto insurance carriers and distributors",
  "Financial services companies",
  "Direct-to-consumer and consumer brands",
];

export function Introduction() {
  return (
    <section aria-labelledby="intro-title" className="relative py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow index="01">Who we are</Eyebrow>
          <h2
            id="intro-title"
            className="mt-6 text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance"
          >
            A performance marketing company organized around <Accent>the moment of decision.</Accent>
          </h2>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-14">
          <div className="grid gap-8 text-[17px] leading-relaxed text-mute sm:grid-cols-2">
            <Reveal delay={80}>
              <p>
                <span className="font-semibold text-paper">
                  IntentVale is a performance marketing and lead generation company serving advertisers in the United
                  States.
                </span>{" "}
                We design, launch and manage acquisition programs across paid media, native placements and
                permission-based email, and we introduce consumers who have requested information to advertisers
                equipped to help them.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                Our value lies in where we focus. Budget and creative are concentrated on audiences already researching
                a product or service, then refined against the measures that matter to the advertiser: qualified
                inquiries, completed applications and acquired customers.
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="mt-12 border-t border-line pt-10">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Who we work with</h3>
            <ul className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {audiences.map((item, i) => (
                <li key={item} className="flex items-start gap-4 bg-ink-950 p-5 text-[15px] text-paper">
                  <span className="font-mono text-xs text-gold">0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-mute">
              <span className="font-semibold text-paper">Why intent matters.</span> A consumer comparing loan offers or
              requesting insurance quotes has already defined a need. Presenting that person with a relevant, clearly
              described option serves the consumer better — and gives the advertiser a far stronger basis for efficient
              acquisition than broad, interruptive reach.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

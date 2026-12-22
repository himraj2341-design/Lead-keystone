import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const words = ["Understand.", "Connect.", "Optimize.", "Scale."];

export function ContactClosing() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden border-t border-line bg-ink-900">
      <div aria-hidden="true" className="absolute inset-0 bg-diagonal opacity-50" />
      <Container className="relative grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <ul aria-hidden="true" className="space-y-1">
            {words.map((word, i) => (
              <li
                key={word}
                className={
                  i === words.length - 1
                    ? "text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-gold"
                    : "text-outline text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]"
                }
              >
                {word}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5">
          <h2 id="closing-title" className="text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
            Intent is the starting point. <span className="text-gold">Performance is the goal.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-mute">
            Every IntentVale partnership follows the same operating sequence: understand the business, connect with
            qualified consumers, optimize on evidence and scale what works. If that is the discipline you expect from an
            acquisition partner, we would welcome a conversation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact-form" size="lg">
              Back to the Form
            </ButtonLink>
            <ButtonLink href="/business-focuses" variant="secondary" size="lg">
              Our Capabilities
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

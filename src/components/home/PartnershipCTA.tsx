import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type PartnershipCTAProps = {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  cta?: string;
  href?: string;
};

export function PartnershipCTA({
  eyebrow = "Partner with IntentVale",
  title = (
    <>
      Let&apos;s build something
      <br className="hidden sm:block" /> that <span className="bg-ink-950 px-3 text-gold">performs.</span>
    </>
  ),
  text = "Whether you are launching a new acquisition program or seeking greater efficiency from an existing one, we would welcome the opportunity to understand your objectives and outline how IntentVale could contribute.",
  cta = "Start a Conversation",
  href = "/contact",
}: PartnershipCTAProps) {
  return (
    <section aria-label="Partnership call to action" className="relative py-20 sm:py-28">
      <Container>
        <Reveal className="relative overflow-hidden bg-gold px-6 py-16 text-ink-950 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          {/* geometric field */}
          <svg
            aria-hidden="true"
            className="absolute -right-24 top-1/2 h-[140%] -translate-y-1/2 opacity-[0.18] sm:right-0"
            viewBox="0 0 400 400"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={i}
                d={`M${40 + i * 18} 40 L 200 ${360 - i * 22} L ${360 - i * 18} 40`}
                fill="none"
                stroke="#101113"
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <div aria-hidden="true" className="absolute left-0 top-0 h-full w-2 bg-ink-950" />

          <div className="relative max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-950/70">{eyebrow}</p>
            <h2 className="mt-6 text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink-950">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-ink-950/75 sm:text-lg">{text}</p>
            <div className="mt-10">
              <ButtonLink
                href={href}
                size="lg"
                variant="dark"
                className="focus-visible:outline-ink-950"
              >
                {cta}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

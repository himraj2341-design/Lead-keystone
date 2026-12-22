import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow } from "@/components/ui/SectionHeading";
import { industries } from "@/lib/industries";

export function IndustriesOverview() {
  return (
    <section aria-labelledby="industries-title" className="relative py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow index="05">Industries</Eyebrow>
            <h2
              id="industries-title"
              className="mt-6 text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em]"
            >
              Where consumer decisions <Accent>carry weight.</Accent>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-mute sm:text-[17px]">
              We concentrate on categories in which consumers evaluate their options carefully before committing, and
              in which reaching a qualified prospect at the right moment has a material effect on acquisition
              economics.
            </p>
            <div className="mt-10">
              <ButtonLink href="/business-focuses#industries" variant="secondary">
                View Business Focuses
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <ul className="border-t border-line lg:col-span-8">
          {industries.map((industry, i) => (
            <Reveal as="li" key={industry.name} delay={i * 70} className="border-b border-line">
              <Link
                href="/business-focuses#industries"
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-8 transition-colors sm:gap-8 sm:py-10"
              >
                <span className="pt-2 font-mono text-xs text-mute transition-colors group-hover:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[clamp(1.5rem,3.4vw,2.5rem)] font-extrabold leading-tight tracking-[-0.035em] transition-colors duration-300 group-hover:text-gold">
                    {industry.name}
                  </span>
                  <span className="mt-3 block max-w-xl text-[15px] leading-relaxed text-mute">{industry.short}</span>
                </span>
                <span className="mt-2 flex size-10 items-center justify-center border border-line transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink-950">
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

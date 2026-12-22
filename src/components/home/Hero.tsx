import { Arch } from "@/components/brand/Arch";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pt-8 lg:pt-10">
      <Container>
        <div className="relative mx-auto max-w-[1120px] [container-type:inline-size]">
          <Arch className="block h-auto w-full" />
          <div className="pb-20 pt-10 text-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[36%] lg:mx-auto lg:w-[60%] lg:p-0">
            <h1 id="hero-title" className="text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-[4.7cqw]">
              Lead generation, built to bear weight.
            </h1>
            <p className="mx-auto mt-5 max-w-[34rem] text-lg leading-relaxed text-stone-mute">
              Lead Keystone brings lenders, insurers and consumer brands together with people who are looking for what
              they sell.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Partner with us
              </ButtonLink>
              <ButtonLink href="/business-focuses" variant="secondary" size="lg">
                See what we do
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

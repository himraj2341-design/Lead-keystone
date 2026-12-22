import { ButtonLink } from "./Button";
import { Container } from "./Container";

type KeystoneCTAProps = { title: string; text: string; cta: string; href: string };

/** Closing call to action, cut in the shape of a keystone. */
export function KeystoneCTA({ title, text, cta, href }: KeystoneCTAProps) {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="keystone-shape bg-sand px-9 py-16 text-center text-deep sm:px-16 lg:px-[17%] lg:py-20">
          <h2 id="cta-title" className="text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-[34rem] text-lg leading-relaxed">{text}</p>
          <ButtonLink href={href} variant="dark" size="lg" className="mt-8 focus-visible:outline-deep">
            {cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

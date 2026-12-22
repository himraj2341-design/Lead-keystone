import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { industries } from "@/lib/industries";

export function IndustriesOverview() {
  return (
    <section aria-labelledby="industries-title" className="bg-lift py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-[42rem] text-center">
          <h2 id="industries-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            Markets we know well
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-mute">
            We work in areas where people compare before they commit, and where a good introduction saves time for both
            sides.
          </p>
        </div>
        {/* A row of arched windows */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry) => (
            <li
              key={industry.name}
              className="rounded-t-[10rem] bg-ground px-7 pb-10 pt-24 text-center last:sm:col-span-2 lg:px-5 last:lg:col-span-1"
            >
              <h3 className="text-xl font-semibold leading-snug">{industry.name}</h3>
              <p className="mx-auto mt-3 max-w-[18rem] leading-relaxed text-stone-mute">{industry.short}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/business-focuses" variant="secondary" size="lg">
            Explore our business focuses
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { industries } from "@/lib/industries";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="bg-deep py-20 sm:py-28">
      <Container>
        <h2 id="industries-heading" className="text-4xl font-semibold leading-tight sm:text-5xl">
          Industries we serve
        </h2>
        <ul className="mt-12 space-y-1.5">
          {industries.map((industry) => (
            <li key={industry.name} className="grid gap-3 bg-lift p-7 md:grid-cols-[18rem_1fr] md:items-center md:gap-10 md:px-10">
              <h3 className="text-2xl font-semibold">{industry.name}</h3>
              <p className="max-w-[44rem] text-lg leading-relaxed text-stone-mute">{industry.long}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

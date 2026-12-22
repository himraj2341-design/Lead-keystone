import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";

/** Each stage stands one course higher than the last. */
const stages = [
  {
    name: "Understand",
    text: "We learn who your best customers are, who you cannot accept, and what a new customer is worth to you.",
    className: "bg-lift lg:min-h-[250px]",
  },
  {
    name: "Connect",
    text: "We choose the channels, write the ads and build the pages that bring the right people to your offer.",
    className: "bg-course lg:min-h-[320px]",
  },
  {
    name: "Optimize",
    text: "We compare what we expected with what happened, then change the audience, the message or the budget.",
    className: "bg-seam lg:min-h-[390px]",
  },
  {
    name: "Scale",
    text: "Once the results hold steady, we increase spend in stages and check quality at each one.",
    className: "bg-sand text-deep lg:min-h-[460px]",
  },
];

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="bg-deep pt-20 sm:pt-28">
      <Container>
        <div className="max-w-[34rem] lg:max-w-[27rem]">
          <h2 id="approach-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            We build from the ground up
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-mute">
            Each stage rests on the one before it. Skip the early work and the later work has nothing to stand on.
          </p>
        </div>
        <ol className="mt-12 grid items-end gap-1.5 pb-20 sm:grid-cols-2 lg:-mt-28 lg:grid-cols-4 lg:pb-0">
          {stages.map((stage, i) => (
            <li key={stage.name} className={cn("h-full p-7 lg:h-auto", stage.className)}>
              <h3 className="text-2xl font-semibold">{stage.name}</h3>
              <p className={cn("mt-3 leading-relaxed", i < 3 && "text-stone")}>{stage.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

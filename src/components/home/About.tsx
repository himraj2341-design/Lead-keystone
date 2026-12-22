import { Container } from "@/components/ui/Container";

const beliefs = [
  {
    title: "Interest comes first",
    text: "It is easier to help someone who is already looking than to persuade someone who is not. We put our effort where the need exists.",
  },
  {
    title: "Results need a definition",
    text: "Before spending begins, we agree with the advertiser what a good result is and what it may cost.",
  },
  {
    title: "People deserve a straight answer",
    text: "Our ads say what is on offer and who is behind it. Someone who feels misled will not become a good customer.",
  },
  {
    title: "Advertisers know their business",
    text: "We ask a lot of questions at the start and listen to the sales team throughout. They hear things that no report shows.",
  },
  {
    title: "Good campaigns are maintained",
    text: "Audiences tire, prices move and competitors react. We keep testing so that a campaign does not quietly wear out.",
  },
  {
    title: "Time is an advantage",
    text: "The longer we work together, the better we know which customers stay. We plan for that from the first month.",
  },
];

export function About() {
  return (
    <section aria-labelledby="about-title" className="py-20 sm:py-28">
      <Container>
        <h2 id="about-title" className="max-w-[18ch] text-4xl font-semibold leading-tight sm:text-5xl">
          What we believe about winning customers
        </h2>
        <dl className="mt-14 space-y-10 lg:ml-[25%]">
          {beliefs.map((belief) => (
            <div key={belief.title} className="grid gap-2 md:grid-cols-[17rem_1fr] md:gap-10">
              <dt className="font-display text-xl font-semibold leading-snug">{belief.title}</dt>
              <dd className="max-w-[36rem] text-lg leading-relaxed text-stone-mute">{belief.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

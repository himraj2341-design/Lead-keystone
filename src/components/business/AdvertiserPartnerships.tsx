import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const terms = [
  {
    title: "Getting aligned",
    text: "We start with your products, your approved claims, your compliance rules and the people we will deal with day to day.",
  },
  {
    title: "Setting the goal",
    text: "Together we choose the action that counts, such as an application or a quote request, and the price that makes it worthwhile.",
  },
  {
    title: "Describing the customer",
    text: "You tell us who you can accept, where you operate and who to leave out. We build campaigns to match.",
  },
  {
    title: "Measuring fairly",
    text: "We agree how results are counted and how often we review them. If you can share which leads became customers, we use that too.",
  },
  {
    title: "Staying the course",
    text: "The same people stay on your account and keep a record of what has been tried, so nothing is learned twice.",
  },
  {
    title: "Growing carefully",
    text: "When a program is ready for more, we add budget, audiences or channels one at a time and watch how quality responds.",
  },
];

export function AdvertiserPartnerships() {
  return (
    <section id="partnerships" aria-labelledby="partnerships-title" className="pt-20 sm:pt-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <h2 id="partnerships-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            How we work with advertisers
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-stone-mute">
              Lending companies, insurance providers and direct brands all buy leads for different reasons. We shape each
              partnership around yours, put the terms in plain language and review them as your business changes.
            </p>
            <ButtonLink href="/contact" size="lg" className="mt-7">
              Discuss a partnership
            </ButtonLink>
          </div>
        </div>
        {/* A lintel resting on its columns */}
        <div className="mt-16">
          <div aria-hidden="true" className="h-5 bg-sand" />
          <dl className="grid gap-x-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {terms.map((term) => (
              <div key={term.title} className="mt-1.5 bg-lift p-7 sm:p-9">
                <dt className="font-display text-2xl font-semibold">{term.title}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-stone-mute">{term.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

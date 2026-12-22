import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";

/** Laid like a stone wall: joints are staggered from one row to the next. */
const reasons = [
  {
    title: "We work toward your numbers",
    text: "Clicks are easy to buy. We plan around the cost and quality of the customers you gain, and report on the same terms.",
    span: "lg:col-span-7",
  },
  {
    title: "We know who you can serve",
    text: "Your eligibility rules and service areas shape our targeting before the first ad runs.",
    span: "lg:col-span-5",
  },
  {
    title: "One team, several channels",
    text: "Email, native and paid media share the same plan, so lessons travel between them.",
    span: "lg:col-span-4",
  },
  {
    title: "We turn away poor leads",
    text: "A long list of the wrong people wastes your sales team’s day. If a source keeps sending unsuitable inquiries, we stop using it, even when it is cheap.",
    span: "lg:col-span-8",
  },
  {
    title: "Evidence settles arguments",
    text: "When we disagree about a headline or an audience, we test both and let the results decide.",
    span: "lg:col-span-6",
  },
  {
    title: "You hear it from us first",
    text: "If a campaign slips, we tell you what happened and what we are changing. You will not have to find it in a report.",
    span: "lg:col-span-6",
  },
];

export function WhyLeadKeystone() {
  return (
    <section aria-labelledby="why-title" className="py-20 sm:py-28">
      <Container>
        <h2 id="why-title" className="mx-auto max-w-[20ch] text-center text-4xl font-semibold leading-tight sm:text-5xl">
          Why work with Lead Keystone
        </h2>
        <ul className="mt-14 grid gap-1.5 lg:grid-cols-12">
          {reasons.map((reason, i) => (
            <li key={reason.title} className={cn("p-7 sm:p-9", i % 3 === 1 ? "bg-course" : "bg-lift", reason.span)}>
              <h3 className="text-2xl font-semibold leading-snug">{reason.title}</h3>
              <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-stone-mute">{reason.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";

const partners = [
  { title: "Lending companies", text: "You offer personal loans and want inquiries from borrowers you can consider." },
  { title: "Insurance providers", text: "You write auto policies and want to be on the list when drivers compare." },
  { title: "Financial services companies", text: "You need campaigns that respect your approved wording and disclosures." },
  { title: "Direct brands", text: "You sell to consumers and want each new customer at a price that makes sense." },
];

export function PartnerTypes() {
  return (
    <section aria-labelledby="partners-title" className="bg-deep py-20 sm:py-28">
      <Container>
        <h2 id="partners-title" className="text-center text-4xl font-semibold leading-tight sm:text-5xl">
          Who we would like to hear from
        </h2>
        <ul className="mt-14 grid gap-1.5 sm:grid-cols-2">
          {partners.map((partner) => (
            <li key={partner.title} className="bg-lift p-7 text-center sm:p-10">
              <h3 className="text-2xl font-semibold">{partner.title}</h3>
              <p className="mx-auto mt-3 max-w-[26rem] text-lg leading-relaxed text-stone-mute">{partner.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

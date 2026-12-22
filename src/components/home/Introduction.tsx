import { Container } from "@/components/ui/Container";

export function Introduction() {
  return (
    <section aria-labelledby="intro-title" className="bg-lift py-20 sm:py-28">
      <Container className="max-w-[920px]! text-center">
        <h2 id="intro-title" className="text-3xl font-medium leading-snug sm:text-[2.6rem]">
          In an arch, the keystone is the piece that lets every other stone do its job. We play that part between
          advertisers and their next customers.
        </h2>
        <div className="mx-auto mt-10 max-w-[42rem] space-y-5 text-lg leading-relaxed text-stone-mute">
          <p>
            Lead Keystone is a performance marketing and lead generation company. We plan and run email, native
            advertising and paid media, and we introduce people who ask for information to companies that can help them.
          </p>
          <p>
            We work with lenders, insurers, financial services companies and brands that sell direct. They need new
            customers, so we measure our work in inquiries, applications and sales.
          </p>
        </div>
      </Container>
    </section>
  );
}

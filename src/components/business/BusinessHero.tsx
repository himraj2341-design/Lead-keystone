import { Container } from "@/components/ui/Container";

export function BusinessHero() {
  return (
    <section aria-labelledby="business-title" className="bg-lift py-16 text-center sm:py-24">
      <Container className="max-w-[980px]!">
        <h1 id="business-title" className="text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-6xl">
          Four ways to reach people, in the markets we know
        </h1>
        <p className="mx-auto mt-7 max-w-[42rem] text-lg leading-relaxed text-stone-mute">
          We offer email, native advertising, media buying and lead generation. You can use one on its own or combine
          them in a single plan. Much of our attention goes to personal loans, auto insurance and financial services,
          where people think hard before they choose.
        </p>
      </Container>
    </section>
  );
}

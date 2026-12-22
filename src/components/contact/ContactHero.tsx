import { Container } from "@/components/ui/Container";

export function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className="relative -mt-[76px] overflow-hidden pt-[76px]">
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
      {/* converging lines motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="absolute -right-24 top-16 hidden h-[420px] opacity-60 lg:block"
      >
        {Array.from({ length: 11 }).map((_, i) => (
          <path
            key={i}
            d={`M600 ${20 + i * 36} C 420 ${20 + i * 36}, 360 200, 220 200`}
            fill="none"
            stroke={i === 5 ? "#F5C542" : "#303237"}
            strokeWidth={i === 5 ? 2 : 1}
          />
        ))}
        <circle cx="220" cy="200" r="7" fill="#F5C542" />
        <circle cx="220" cy="200" r="16" fill="none" stroke="#F5C542" className="animate-pulse-ring" />
      </svg>

      <Container className="relative pb-20 pt-16 lg:pb-28 lg:pt-24">
        <p className="animate-rise flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
          <span className="inline-block size-1.5 bg-gold" aria-hidden="true" />
          Contact Us
        </p>
        <h1
          id="contact-title"
          className="animate-rise mt-8 max-w-4xl text-[clamp(2.8rem,7.4vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.05em]"
          style={{ animationDelay: "80ms" }}
        >
          Let&apos;s start a <span className="text-gold">conversation.</span>
        </h1>
        <p
          className="animate-rise mt-8 max-w-2xl text-base leading-relaxed text-mute sm:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          We welcome conversations with advertisers, lending and insurance companies, financial services providers and
          direct brands. Whether you are evaluating a new acquisition channel or looking for a long-term performance
          partner, tell us about your objectives and we will arrange an introductory discussion.
        </p>
      </Container>
    </section>
  );
}

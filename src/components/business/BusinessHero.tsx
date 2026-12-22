import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { focuses } from "@/lib/focuses";

export function BusinessHero() {
  return (
    <section aria-labelledby="business-title" className="relative -mt-[76px] overflow-hidden pt-[76px]">
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 size-[480px] rounded-full bg-gold/10 blur-[140px]" />

      <Container className="relative grid gap-16 pb-24 pt-16 lg:grid-cols-12 lg:pb-32 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="animate-rise flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
            <span className="inline-block size-1.5 bg-gold" aria-hidden="true" />
            Business Focuses
          </p>
          <h1
            id="business-title"
            className="animate-rise mt-8 text-[clamp(2.6rem,6.8vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.05em]"
            style={{ animationDelay: "80ms" }}
          >
            Performance built around <span className="text-gold">consumer intent.</span>
          </h1>
          <div className="animate-rise mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-mute sm:text-[17px]" style={{ animationDelay: "160ms" }}>
            <p>
              IntentVale operates four complementary capabilities: first-party email marketing, native advertising,
              performance media buying and consumer lead generation. Each plays a distinct role in the consumer’s
              research process, and together they allow us to engage prospects from first discovery through to a
              completed inquiry.
            </p>
            <p>
              We apply these capabilities in greatest depth to personal lending, auto insurance and financial services
              — categories defined by considered decisions and specific advertiser requirements — and to consumer
              brands that expect the same level of accountability from their acquisition partners.
            </p>
          </div>
        </div>

        <nav aria-label="Capabilities on this page" className="animate-rise lg:col-span-5 lg:pt-4" style={{ animationDelay: "240ms" }}>
          <div className="border border-line bg-ink-900/70 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">On this page</p>
            <ol className="mt-6">
              {focuses.map((focus) => (
                <li key={focus.id} className="border-t border-line first:border-t-0">
                  <a
                    href={`#${focus.id}`}
                    className="group flex items-center gap-4 py-3.5 text-[15px] font-semibold text-paper transition-colors hover:text-gold"
                  >
                    <span className="font-mono text-xs font-normal text-mute group-hover:text-gold">{focus.index}</span>
                    <span className="flex-1">{focus.title}</span>
                    <ArrowDownRight className="size-4 text-mute transition-all group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden="true" />
                  </a>
                </li>
              ))}
              {[
                { id: "industries", label: "Industries We Serve" },
                { id: "partnerships", label: "Advertiser Partnerships" },
              ].map((item, i) => (
                <li key={item.id} className="border-t border-line">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center gap-4 py-3.5 text-[15px] font-semibold text-paper transition-colors hover:text-gold"
                  >
                    <span className="font-mono text-xs font-normal text-mute group-hover:text-gold">
                      {String(focuses.length + i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <ArrowDownRight className="size-4 text-mute transition-all group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </Container>
    </section>
  );
}

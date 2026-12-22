import { Briefcase, Car, Landmark, ShoppingBag, Wallet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/components/ui/cn";
import { industries } from "@/lib/industries";

const icons: LucideIcon[] = [Wallet, Landmark, Car, Briefcase, ShoppingBag];

/** Business page names lending as "Personal Lending". */
const displayName = (name: string) => (name === "Lending and Personal Loans" ? "Personal Lending" : name);

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative scroll-mt-24 border-y border-line bg-ink-900 py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          index="08"
          eyebrow="Industries we serve"
          id="industries-heading"
          align="split"
          title={
            <>
              Specialist focus, <Accent>shared discipline.</Accent>
            </>
          }
          description="Each category has its own consumer journey, regulatory context and advertiser requirements. Our method stays consistent across them: define the qualified customer, reach them where they research, measure what converts and refine continuously."
        />

        <ul className="mt-16 grid gap-4 md:grid-cols-6">
          {industries.map((industry, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                as="li"
                key={industry.name}
                delay={(i % 3) * 90}
                className={cn(
                  "group relative flex flex-col border border-line bg-ink-950 p-7 transition-colors duration-500 hover:border-gold/50 sm:p-8",
                  i < 2 ? "md:col-span-3" : "md:col-span-2",
                )}
              >
                <div className="flex items-start justify-between">
                  <Icon className="size-6 text-gold" aria-hidden="true" />
                  <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-10 text-2xl font-extrabold tracking-[-0.03em]">{displayName(industry.name)}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{industry.long}</p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                />
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

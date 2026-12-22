import { BarChart3, Gauge, Handshake, Layers, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/components/ui/cn";

type Differentiator = {
  title: string;
  text: string;
  icon: LucideIcon;
  className: string;
};

const items: Differentiator[] = [
  {
    title: "Performance-first thinking",
    text: "Every engagement begins with a shared definition of success: the conversion event, the acceptable cost and the quality threshold. That definition governs channel selection, creative direction and budget pacing, and keeps the program accountable to business results rather than activity metrics.",
    icon: Gauge,
    className: "lg:col-span-7 lg:row-span-2",
  },
  {
    title: "Audience-focused execution",
    text: "Targeting is built around the consumers an advertiser is able to serve, using eligibility and product-fit criteria rather than broad demographic proxies.",
    icon: Users,
    className: "lg:col-span-5",
  },
  {
    title: "Multi-channel capabilities",
    text: "Paid media, native and email reach consumers at different stages of research. Operating all three lets us coordinate messaging and direct budget to where each audience is most responsive.",
    icon: Layers,
    className: "lg:col-span-5",
  },
  {
    title: "Quality-conscious lead generation",
    text: "Lead criteria are defined with the advertiser before launch. Quality is monitored throughout the program, and sources that fall short are adjusted or removed.",
    icon: ShieldCheck,
    className: "lg:col-span-4",
  },
  {
    title: "Data-informed optimization",
    text: "Conversion paths, creative response and placement performance are reviewed on a set cadence, and each review ends in specific, documented changes.",
    icon: BarChart3,
    className: "lg:col-span-4",
  },
  {
    title: "Partnership-driven approach",
    text: "We work as an extension of the advertiser’s acquisition team: sharing context openly, raising issues early and planning with long-term performance in mind.",
    icon: Handshake,
    className: "lg:col-span-4",
  },
];

export function WhyIntentVale() {
  return (
    <section aria-labelledby="why-title" className="relative border-t border-line bg-ink-900 py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Why IntentVale"
          id="why-title"
          title={
            <>
              Built for advertisers who measure <Accent>what matters.</Accent>
            </>
          }
          description="Access to media is widely available. What distinguishes a performance partner is how it defines quality, how transparently it reports and how it acts when results call for difficult decisions."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {items.map((item, i) => {
            const Icon = item.icon;
            const featured = i === 0;
            return (
              <Reveal
                key={item.title}
                delay={(i % 3) * 90}
                className={cn(
                  "group relative overflow-hidden border p-7 transition-colors duration-500 sm:p-9",
                  featured
                    ? "flex flex-col justify-between border-gold/40 bg-ink-950"
                    : "border-line bg-ink-800/60 hover:border-gold/50",
                  item.className,
                )}
              >
                {featured ? (
                  <>
                    <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40 mask-radial" />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-24 -right-24 size-72 rounded-full border border-gold/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-12 -right-12 size-48 rounded-full border border-gold/30"
                    />
                  </>
                ) : null}
                <div className="relative">
                  <Icon
                    className={cn("size-6", featured ? "text-gold" : "text-mute group-hover:text-gold")}
                    aria-hidden="true"
                  />
                </div>
                <div className={cn("relative", featured ? "mt-16 max-w-md" : "mt-8")}>
                  <h3
                    className={cn(
                      "font-bold tracking-tight",
                      featured ? "text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.035em]" : "text-xl",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className={cn("mt-4 leading-relaxed text-mute", featured ? "text-base sm:text-[17px]" : "text-[15px]")}>
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

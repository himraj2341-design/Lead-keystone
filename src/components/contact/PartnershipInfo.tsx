import { Building2, Car, Landmark, Megaphone, ShoppingBag } from "lucide-react";
import { site } from "@/lib/site";

const partners = [
  {
    icon: Megaphone,
    title: "Advertisers",
    text: "Companies seeking accountable customer acquisition across paid media, native and email.",
  },
  {
    icon: Landmark,
    title: "Lending companies",
    text: "Personal loan and consumer lending providers seeking qualified borrower inquiries within defined criteria.",
  },
  {
    icon: Car,
    title: "Insurance providers",
    text: "Auto insurance carriers and distributors looking to reach drivers who are comparing coverage.",
  },
  {
    icon: Building2,
    title: "Financial services firms",
    text: "Providers that require acquisition executed within approved messaging and disclosure standards.",
  },
  {
    icon: ShoppingBag,
    title: "Direct brands",
    text: "Direct-to-consumer and consumer-facing brands focused on measurable, performance-based growth.",
  },
];

const nextSteps = [
  "Our partnerships team reviews your inquiry and the information provided.",
  "We contact you to arrange an introductory call at a convenient time.",
  "We discuss objectives, audience requirements and program fit, and outline potential next steps.",
];

export function PartnershipInfo() {
  return (
    <aside aria-labelledby="partner-info-title" className="space-y-12">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Who we work with</p>
        <h2 id="partner-info-title" className="mt-4 text-3xl font-extrabold tracking-[-0.035em]">
          Partners we welcome
        </h2>
        <ul className="mt-8 border-t border-line">
          {partners.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group flex gap-4 border-b border-line py-5">
              <span className="flex size-10 shrink-0 items-center justify-center border border-line text-mute transition-colors group-hover:border-gold group-hover:text-gold">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold tracking-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mute">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-line bg-ink-900 p-6 sm:p-8">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">What happens next</h2>
        <ol className="mt-6 space-y-5">
          {nextSteps.map((step, i) => (
            <li key={step} className="flex gap-4 text-[15px] leading-relaxed text-paper/90">
              <span className="flex size-7 shrink-0 items-center justify-center bg-gold font-mono text-xs font-medium text-ink-950">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        {site.contactEmail ? (
          <p className="mt-8 border-t border-line pt-6 text-sm text-mute">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.contactEmail}`} className="font-semibold text-paper underline-offset-4 hover:text-gold hover:underline">
              {site.contactEmail}
            </a>
          </p>
        ) : null}
      </div>
    </aside>
  );
}

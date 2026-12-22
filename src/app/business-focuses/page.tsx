import type { Metadata } from "next";
import { BusinessHero } from "@/components/business/BusinessHero";
import { BusinessFocus } from "@/components/business/BusinessFocus";
import { Industries } from "@/components/business/Industries";
import { AdvertiserPartnerships } from "@/components/business/AdvertiserPartnerships";
import { PartnershipCTA } from "@/components/home/PartnershipCTA";
import { focuses } from "@/lib/focuses";

export const metadata: Metadata = {
  title: "Business Focuses",
  description:
    "First-party email marketing, native advertising, performance media buying and consumer lead generation for personal lending, auto insurance, financial services and consumer brands.",
};

export default function BusinessFocusesPage() {
  const channels = focuses.filter((focus) => focus.layout === "split");
  const verticals = focuses.filter((focus) => focus.layout === "ledger");

  return (
    <>
      <BusinessHero />

      <div className="border-t border-line">
        {channels.map((focus, i) => (
          <div key={focus.id} className={i % 2 === 1 ? "border-y border-line bg-ink-900" : undefined}>
            <BusinessFocus focus={focus} />
          </div>
        ))}
      </div>

      <div className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[480px] bg-diagonal opacity-40 mask-fade-b" />
        <div className="relative pt-6">
          {verticals.map((focus) => (
            <BusinessFocus key={focus.id} focus={focus} />
          ))}
        </div>
      </div>

      <Industries />
      <AdvertiserPartnerships />
      <PartnershipCTA
        eyebrow="Work with IntentVale"
        title={
          <>
            Ready to reach consumers <span className="bg-ink-950 px-3 text-gold">with intent?</span>
          </>
        }
        text="Share your products, target customers and acquisition goals. Our team will respond with an initial view of how IntentVale could support your program."
        cta="Contact Our Team"
      />
    </>
  );
}

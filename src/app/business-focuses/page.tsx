import type { Metadata } from "next";
import { AdvertiserPartnerships } from "@/components/business/AdvertiserPartnerships";
import { BusinessHero } from "@/components/business/BusinessHero";
import { FocusGuide } from "@/components/business/FocusGuide";
import { Industries } from "@/components/business/Industries";
import { KeystoneCTA } from "@/components/ui/KeystoneCTA";

export const metadata: Metadata = {
  title: "Business Focuses",
  description:
    "Email marketing, native advertising, media buying and lead generation from Lead Keystone, with a focus on personal loans, auto insurance and financial services.",
};

export default function BusinessFocusesPage() {
  return (
    <>
      <BusinessHero />
      <FocusGuide />
      <Industries />
      <AdvertiserPartnerships />
      <KeystoneCTA
        title="Not sure where to begin?"
        text="Tell us what you sell and who buys it. We will suggest a sensible first campaign, or say so if we are not the right fit."
        cta="Contact our team"
        href="/contact"
      />
    </>
  );
}

import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { About } from "@/components/home/About";
import { Approach } from "@/components/home/Approach";
import { WhyIntentVale } from "@/components/home/WhyIntentVale";
import { IndustriesOverview } from "@/components/home/IndustriesOverview";
import { PartnershipCTA } from "@/components/home/PartnershipCTA";

export const metadata: Metadata = {
  title: { absolute: "IntentVale — Where Intent Meets Performance" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <About />
      <Approach />
      <WhyIntentVale />
      <IndustriesOverview />
      <PartnershipCTA />
    </>
  );
}

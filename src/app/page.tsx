import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { Approach } from "@/components/home/Approach";
import { Hero } from "@/components/home/Hero";
import { IndustriesOverview } from "@/components/home/IndustriesOverview";
import { Introduction } from "@/components/home/Introduction";
import { WhyLeadKeystone } from "@/components/home/WhyLeadKeystone";
import { KeystoneCTA } from "@/components/ui/KeystoneCTA";

export const metadata: Metadata = {
  title: { absolute: "Lead Keystone | Performance Marketing & Lead Generation" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <About />
      <Approach />
      <WhyLeadKeystone />
      <IndustriesOverview />
      <KeystoneCTA
        title="Let’s build something that performs"
        text="Tell us who you want to reach and what a new customer is worth to you. We will tell you how we would go about it."
        cta="Start a conversation"
        href="/contact"
      />
    </>
  );
}

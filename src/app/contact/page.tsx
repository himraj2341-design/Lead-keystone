import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactIntro } from "@/components/contact/ContactIntro";
import { PartnerTypes } from "@/components/contact/PartnerTypes";
import { Container } from "@/components/ui/Container";
import { KeystoneCTA } from "@/components/ui/KeystoneCTA";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Lead Keystone about advertiser partnerships, media buying, lead generation or another idea.",
};

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-title" className="py-14 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <ContactIntro />
          <div className="rounded-t-[3rem] bg-lift px-5 py-10 sm:p-12">
            <ContactForm />
          </div>
        </Container>
      </section>
      <PartnerTypes />
      <KeystoneCTA
        title="Want to know more first?"
        text="Read how we approach each service and market, and what we ask of an advertiser before a campaign begins."
        cta="See our business focuses"
        href="/business-focuses"
      />
    </>
  );
}

import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { PartnershipInfo } from "@/components/contact/PartnershipInfo";
import { ContactClosing } from "@/components/contact/ContactClosing";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with IntentVale about advertiser partnerships, media buying, lead generation and other business opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section id="contact-form" aria-labelledby="form-title" className="relative scroll-mt-24 pb-24 sm:pb-32">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="border border-line bg-ink-900/60 p-6 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Inquiry form</p>
              <h2 id="form-title" className="mt-4 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
                Tell us about your goals
              </h2>
              <p className="mt-3 mb-10 max-w-lg text-[15px] leading-relaxed text-mute">
                Context on your products, target customers and current acquisition channels helps us prepare a more
                useful first conversation.
              </p>
              <ContactForm />
            </div>
          </div>
          <div className="lg:col-span-5">
            <PartnershipInfo />
          </div>
        </Container>
      </section>
      <ContactClosing />
    </>
  );
}

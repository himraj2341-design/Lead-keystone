import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { navItems, site } from "@/lib/site";

const capabilities = [
  { label: "First-Party Email Marketing", href: "/business-focuses#email-marketing" },
  { label: "Native Advertising", href: "/business-focuses#native-advertising" },
  { label: "Performance Media Buying", href: "/business-focuses#media-buying" },
  { label: "Consumer Lead Generation", href: "/business-focuses#lead-generation" },
  { label: "Advertiser Partnerships", href: "/business-focuses#partnerships" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink-950">
      <Container className="grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mute">
            A performance marketing and customer acquisition company helping advertisers and direct brands reach
            consumers at the point of decision.
          </p>
          <p className="mt-8 text-2xl font-extrabold tracking-[-0.03em]">
            Where Intent Meets <span className="text-gold">Performance.</span>
          </p>
        </div>

        <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Company</h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-mute transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Capabilities</h2>
            <ul className="mt-5 space-y-3">
              {capabilities.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-mute transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-3">
            <Link
              href="/contact"
              className="group flex items-center justify-between gap-6 border-y border-line py-6 transition-colors hover:border-gold"
            >
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                  New business
                </span>
                <span className="mt-2 block text-xl font-bold tracking-tight">
                  {site.contactEmail ?? "Start a conversation with our partnerships team"}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 IntentVale. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            IntentVale is a marketing company. It is not a lender, insurer or financial adviser and does not make
            credit or coverage decisions.
          </p>
        </Container>
      </div>
    </footer>
  );
}

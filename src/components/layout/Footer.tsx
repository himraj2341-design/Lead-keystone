import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { focuses } from "@/lib/focuses";
import { navItems, site } from "@/lib/site";

const linkClass = "text-stone-mute transition-colors hover:text-stone";

export function Footer() {
  return (
    <footer className="bg-deep">
      <Container className="flex flex-col items-center py-16 text-center">
        <Logo />
        <p className="mt-5 max-w-md leading-relaxed text-stone-mute">
          Performance marketing and lead generation for lenders, insurers, financial services companies and consumer
          brands.
        </p>
        {site.contactEmail ? (
          <a href={`mailto:${site.contactEmail}`} className="mt-4 font-semibold text-sand">
            {site.contactEmail}
          </a>
        ) : null}
        <nav aria-label="Footer" className="mt-10 space-y-5">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-semibold">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-[15px]">
            {focuses.map((focus) => (
              <li key={focus.id}>
                <Link href={`/business-focuses#${focus.id}`} className={linkClass}>
                  {focus.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-stone-mute">
          Lead Keystone is a marketing company. It is not a lender, an insurer or a financial adviser, and it does not
          make credit or coverage decisions.
        </p>
        <p className="mt-3 text-sm text-stone-mute">© 2026 Lead Keystone. All rights reserved.</p>
      </Container>
    </footer>
  );
}

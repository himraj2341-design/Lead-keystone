"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";
import { navItems } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = navItems.map((item) => {
    const active = pathname === item.href;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={cn(
            "block rounded-lg px-4 py-3 text-lg font-medium transition-colors lg:py-2 lg:text-[15px]",
            active ? "bg-course text-stone" : "text-stone-mute hover:text-stone",
          )}
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-50 bg-deep">
      <Container>
        <nav aria-label="Primary" className="flex h-[72px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <ul className="-ml-4 hidden gap-1 lg:flex">{links}</ul>
          <Logo onClick={close} />
          <div className="hidden justify-self-end lg:block">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="min-h-11 rounded-lg bg-course px-4 text-[15px] font-semibold lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        <div id="mobile-menu" hidden={!open} className="pb-6 lg:hidden">
          <ul className="space-y-1">{links}</ul>
          <ButtonLink href="/contact" size="lg" onClick={close} className="mt-4 w-full">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

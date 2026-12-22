"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { navItems } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-500",
        scrolled || open ? "border-line/80 bg-ink-950/90 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <Logo onClick={close} />

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block px-4 py-2 text-sm font-medium transition-colors duration-300",
                    active ? "text-paper" : "text-mute hover:text-paper",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-[2px] origin-left bg-gold transition-transform duration-500 ease-out-expo",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <ButtonLink href="/contact" size="md">
            Let&apos;s Talk
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center border border-line text-paper transition-colors hover:border-gold hover:text-gold lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-ink-950 lg:hidden"
      >
        <div className="flex min-h-full flex-col justify-between px-5 pb-10 pt-6 sm:px-8">
          <ul className="flex flex-col">
            {navItems.map((item, i) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-baseline justify-between py-6 text-3xl font-extrabold tracking-[-0.03em] transition-colors",
                      active ? "text-gold" : "text-paper hover:text-gold",
                    )}
                  >
                    {item.label}
                    <span className="font-mono text-xs font-normal text-mute">0{i + 1}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/contact" size="lg" onClick={close} className="w-full">
              Get in Touch
            </ButtonLink>
            <p className="mt-6 text-sm text-mute">Where Intent Meets Performance.</p>
          </div>
        </div>
      </div>
    </header>
  );
}

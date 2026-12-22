import Link from "next/link";
import { cn } from "@/components/ui/cn";

/** An arch of two stones locked by a sandstone keystone. Matches public/favicon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="2 8 60 44" aria-hidden="true" className={cn("h-8 w-auto shrink-0", className)}>
      <path d="M3.0 48.0A29 29 0 0 1 20.2 22.5L26.3 36.2A14 14 0 0 0 18.0 48.5Z" fill="#ECE9DD" />
      <path d="M43.8 22.5A29 29 0 0 1 61.0 48.0L46.0 48.5A14 14 0 0 0 37.7 36.2Z" fill="#ECE9DD" />
      <path d="M19.9 11.9A39 39 0 0 1 44.1 11.9L35.4 38.5A11 11 0 0 0 28.6 38.5Z" fill="#F0B27A" />
    </svg>
  );
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Lead Keystone, home" className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="whitespace-nowrap font-display text-xl font-semibold tracking-[-0.01em]">Lead Keystone</span>
    </Link>
  );
}

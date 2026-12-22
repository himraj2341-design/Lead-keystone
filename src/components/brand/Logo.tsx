import Link from "next/link";
import { cn } from "@/components/ui/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
      <rect x="2" y="2" width="60" height="60" rx="12" fill="#101113" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="11.25" fill="none" stroke="#303237" strokeWidth="1.5" />
      <rect x="15" y="16" width="7" height="32" fill="#F5C542" />
      <path d="M27 16 L37.5 46" stroke="#F5C542" strokeWidth="7" strokeLinecap="square" fill="none" />
      <path d="M37.5 46 L48 16" stroke="#F5F5F2" strokeWidth="7" strokeLinecap="square" fill="none" />
    </svg>
  );
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="IntentVale — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-6deg]" />
      <span className="text-[19px] font-extrabold tracking-[-0.03em] text-paper">
        Intent<span className="text-gold">Vale</span>
      </span>
    </Link>
  );
}

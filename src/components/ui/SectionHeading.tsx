import type { ReactNode } from "react";
import { cn } from "./cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "split";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

/** Eyebrow label with a numbered section indicator. */
export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
      {index ? <span className="text-gold">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
      <span>{children}</span>
    </p>
  );
}

/** Wraps a phrase in the accent colour. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-gold">{children}</span>;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  if (align === "split") {
    return (
      <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
        <Reveal className="lg:col-span-7">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <Tag id={id} className="mt-6 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance">
            {title}
          </Tag>
        </Reveal>
        {description ? (
          <Reveal delay={120} className="lg:col-span-5 lg:pb-2">
            <div className="text-base leading-relaxed text-mute sm:text-lg">{description}</div>
          </Reveal>
        ) : null}
      </div>
    );
  }

  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <Tag id={id} className="mt-6 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance">
        {title}
      </Tag>
      {description ? (
        <div className="mt-6 text-base leading-relaxed text-mute sm:text-lg">{description}</div>
      ) : null}
    </Reveal>
  );
}

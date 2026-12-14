import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type SectionTone = "default" | "subtle" | "tinted" | "brand";

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
  containerSize?: "default" | "narrow" | "wide";
}

const TONE_CLASSES: Record<SectionTone, string> = {
  default: "bg-background",
  subtle: "bg-surface-subtle/60 border-y border-border",
  tinted: "bg-brand-soft/60 border-y border-brand-border/60",
  brand: "bg-brand text-white",
};

/**
 * Standard vertical rhythm and surface wrapper for page sections.
 */
export function Section({
  id,
  tone = "default",
  children,
  className,
  containerSize = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-12 sm:py-16 lg:py-20 scroll-mt-20",
        TONE_CLASSES[tone],
        className
      )}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

/**
 * Editorial section heading with uppercase eyebrow, serif title, and optional right action.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10",
        !isCenter &&
          Boolean(action) &&
          "md:flex-row md:items-end md:justify-between",
        isCenter && "mx-auto max-w-2xl items-center text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "flex flex-col items-center")}>
        {eyebrow ? (
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-[2.25rem] sm:leading-[1.14]">
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

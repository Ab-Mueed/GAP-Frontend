import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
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
  subtle: "bg-surface-subtle border-y border-border",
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
      className={cn("py-16 sm:py-20 lg:py-24 scroll-mt-20", TONE_CLASSES[tone], className)}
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
 * Consistent heading block with optional eyebrow pill, subtitle, and right-aligned CTA.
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
        "mb-10 flex flex-col gap-4 sm:mb-12",
        !isCenter &&
          Boolean(action) &&
          "md:flex-row md:items-end md:justify-between",
        isCenter && "mx-auto max-w-2xl items-center text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "flex flex-col items-center")}>
        {eyebrow ? (
          <Badge variant="brand" className="mb-3">
            {eyebrow}
          </Badge>
        ) : null}
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2.125rem] lg:leading-[1.18]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

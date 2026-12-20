import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  bordered?: boolean;
  className?: string;
}

/**
 * Shared editorial page header used across interior, membership, and member-space
 * routes. Replaces the legacy radial-gradient / pill-badge hero with a clean white
 * header, uppercase eyebrow, serif h1, optional right actions, and optional footer slot.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  children,
  bordered = true,
  className,
}: PageHeaderProps) {
  return (
    <Section
      className={cn(
        "bg-background pt-10 pb-10 sm:pt-12 sm:pb-12",
        bordered && "border-b border-border",
        className
      )}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        {actions ? (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {actions}
          </div>
        ) : null}
      </div>

      {children ? <div className="mt-8">{children}</div> : null}
    </Section>
  );
}

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export interface PageBreadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: readonly PageBreadcrumb[];
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  bordered?: boolean;
  className?: string;
}

/**
 * Shared editorial page header used across interior, membership, and member-space
 * routes. Supports optional breadcrumbs, metadata strip, right actions, and footer slot.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  meta,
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
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-muted"
        >
          {breadcrumbs.map((crumb, index) => (
            <Fragment key={`${crumb.label}-${index}`}>
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-brand"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-foreground">{crumb.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
      ) : null}

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {meta ? <div className="mt-3.5">{meta}</div> : null}
          {description ? (
            <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {actions}
          </div>
        ) : null}
      </div>

      {children ? <div className="mt-8">{children}</div> : null}
    </Section>
  );
}

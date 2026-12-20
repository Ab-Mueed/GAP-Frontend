import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MembershipBannerCardProps {
  tone?: "default" | "subtle";
  icon: ReactNode;
  eyebrow: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
}

/**
 * Shared horizontal callout banner reused by MemberGateStatusBanner and
 * ApplicationStatusBanner.
 */
export function MembershipBannerCard({
  tone = "default",
  icon,
  eyebrow,
  title,
  description,
  actions,
}: MembershipBannerCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 sm:p-8",
        tone === "subtle"
          ? "bg-surface-subtle"
          : "border border-border bg-surface"
      )}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
              tone === "subtle"
                ? "bg-brand text-white"
                : "bg-surface-subtle text-brand"
            )}
          >
            {icon}
          </span>
          <div>
            <div>{eyebrow}</div>
            <h2 className="mt-2 font-serif text-xl font-normal tracking-tight text-foreground sm:text-2xl">
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted">{description}</p>
          </div>
        </div>

        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}

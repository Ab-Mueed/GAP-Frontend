import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "brand" | "neutral" | "outline" | "subtle";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  brand: "bg-brand-soft text-brand border border-brand-border",
  neutral: "bg-surface-subtle text-foreground border border-border",
  outline: "bg-transparent text-muted border border-border-strong",
  subtle: "bg-white/15 text-white border border-white/25",
};

/**
 * Compact pill label for statuses, categories, and metadata tags.
 */
export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

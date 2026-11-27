import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING_CLASSES: Record<NonNullable<CardProps["padding"]>, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-7 sm:p-8",
};

/**
 * Reusable elevated surface container used across programme, mentor,
 * scholarship, journey, and feature cards.
 */
export function Card({
  children,
  className,
  interactive = false,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-surface",
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[0_12px_30px_-14px_rgba(33,93,73,0.16)]",
        PADDING_CLASSES[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("flex flex-col gap-2", className)}>{children}</div>;
}

export function CardContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("mt-4 flex-1", className)}>{children}</div>;
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mt-5 flex items-center justify-between gap-3 border-t border-border pt-4",
        className
      )}
    >
      {children}
    </div>
  );
}

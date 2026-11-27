import Link from "next/link";
import { SITE_CONFIG } from "@/data/keigap";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  inverted?: boolean;
  className?: string;
}

/**
 * Brand wordmark paired with a minimal geometric arch/bridge emblem.
 */
export function BrandMark({
  href = "/",
  inverted = false,
  className,
}: BrandMarkProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-[1.03]",
          inverted
            ? "bg-white text-brand"
            : "bg-brand text-white shadow-xs"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path
            d="M4 17V12a8 8 0 0 1 16 0v5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="12" cy="14" r="2.2" fill="currentColor" />
        </svg>
      </span>
      <span
        className={cn(
          "text-lg font-semibold tracking-tight",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        {SITE_CONFIG.brand}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="group inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {content}
    </Link>
  );
}

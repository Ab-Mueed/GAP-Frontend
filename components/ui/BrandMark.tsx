import Link from "next/link";
import { SITE_CONFIG } from "@/data/keigap";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  inverted?: boolean;
  className?: string;
}

/**
 * Brand wordmark ("keigap.") paired with a circular dark-green leaf emblem.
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
          "flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-[1.03]",
          inverted ? "bg-white text-brand" : "bg-brand text-white"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path
            d="M17.5 6.5C12.5 6.5 7 9.8 7 15.5c0 .9.1 1.6.3 2.2.6.2 1.3.3 2.2.3 5.7 0 9-5.5 9-10.5 0-.4-.3-.8-.8-.9-.1-.1-.2-.1-.2-.1Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 17.5 15 10"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          "text-[1.125rem] font-semibold tracking-tight",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        {SITE_CONFIG.brand}
        <span className="text-brand">.</span>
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

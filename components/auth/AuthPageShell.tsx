import type { ReactNode } from "react";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";

interface AuthPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  highlights: readonly string[];
  children: ReactNode;
}

/**
 * Shared two-column editorial layout for /signin and /signup.
 */
export function AuthPageShell({
  eyebrow,
  title,
  description,
  highlights,
  children,
}: AuthPageShellProps) {
  return (
    <Section className="py-12 sm:py-16 lg:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
            {description}
          </p>

          <ul className="mt-8 space-y-3 border-t border-border pt-6">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">{children}</div>
      </div>
    </Section>
  );
}

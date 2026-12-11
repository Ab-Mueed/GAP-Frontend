"use client";

import type { ReactNode } from "react";
import {
  ButtonLink,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { getContinueHref, useApplicationDraft } from "@/lib/application";

interface ContinueApplicationButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Link to the first unfinished application step that has a page, so
 * "Continue application" always resumes where the applicant left off.
 */
export function ContinueApplicationButton({
  children,
  variant = "primary",
  size = "md",
  className,
}: ContinueApplicationButtonProps) {
  const draft = useApplicationDraft();
  const href = getContinueHref(draft?.completedSteps ?? []);

  return (
    <ButtonLink href={href} variant={variant} size={size} className={className}>
      <span>{children}</span>
      <ArrowRightIcon className="h-4 w-4" />
    </ButtonLink>
  );
}

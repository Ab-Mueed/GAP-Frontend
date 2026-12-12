"use client";

import Link from "next/link";
import { CheckCircleIcon } from "@/components/ui/Icons";
import {
  APPLICATION_STEP_HREFS,
  APPLICATION_STEP_IDS,
  getScreenById,
} from "@/data/keigap";
import { useApplicationDraft } from "@/lib/application";
import { cn } from "@/lib/utils";
import type { ApplicationStepId } from "@/types/keigap";

interface ApplicationStepperProps {
  /** The step being edited on this page; omit on overview pages. */
  currentStep?: ApplicationStepId;
  className?: string;
}

/**
 * Five-step membership application progress indicator. Completed steps come
 * from the saved application draft.
 */
export function ApplicationStepper({
  currentStep,
  className,
}: ApplicationStepperProps) {
  const draft = useApplicationDraft();
  const completed = draft?.completedSteps ?? [];

  return (
    <nav aria-label="Application progress" className={className}>
      <ol className="grid gap-2 sm:grid-cols-5">
        {APPLICATION_STEP_IDS.map((stepId, index) => {
          const screen = getScreenById(stepId);
          const isCurrent = stepId === currentStep;
          const isDone = completed.includes(stepId);
          const href = isCurrent ? undefined : APPLICATION_STEP_HREFS[stepId];
          const itemClasses = cn(
            "flex h-full items-center gap-2.5 rounded-xl border px-3 py-2.5",
            isCurrent
              ? "border-brand bg-brand-soft"
              : "border-border bg-surface",
            href &&
              "transition-colors hover:border-brand-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          );

          const content = (
            <>
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                  isDone
                    ? "bg-brand text-white"
                    : isCurrent
                      ? "bg-white text-brand ring-1 ring-brand"
                      : "bg-surface-subtle text-muted"
                )}
              >
                {isDone ? (
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                ) : (
                  index + 1
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider text-muted">
                  Step {index + 1}
                  {isDone ? " · Saved" : ""}
                </span>
                <span
                  className={cn(
                    "block truncate text-sm font-medium",
                    isCurrent ? "text-brand" : "text-foreground"
                  )}
                >
                  {screen.name}
                </span>
              </span>
            </>
          );

          return (
            <li key={stepId} aria-current={isCurrent ? "step" : undefined}>
              {href ? (
                <Link href={href} className={itemClasses}>
                  {content}
                </Link>
              ) : (
                <div className={itemClasses}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

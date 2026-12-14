"use client";

import Link from "next/link";
import { useEffect, useId } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import { getContinueHref, useApplicationDraft } from "@/lib/application";
import { useSampleSession } from "@/lib/session";

interface WelcomeDialogProps {
  open: boolean;
  onClose: () => void;
  /**
   * Whether following an in-dialog link should call onClose. Disable it when
   * onClose itself navigates (as on /welcome), so the two don't race.
   */
  closeOnNavigate?: boolean;
}

/**
 * Editorial "Apply to join" modal matching the revamped Welcome dialog spec.
 * Introduces temporary membership and routes students either to /signup
 * (or their active application step) or back to exploring public pages.
 */
export function WelcomeDialog({
  open,
  onClose,
  closeOnNavigate = true,
}: WelcomeDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const session = useSampleSession();
  const draft = useApplicationDraft();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const startHref = draft
    ? getContinueHref(draft.completedSteps)
    : session
      ? ROUTES.membership.application
      : ROUTES.signup;

  const startLabel = draft
    ? "Continue your application"
    : "Start your application";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-foreground/45 backdrop-blur-xs transition-opacity"
      />

      <div className="relative z-10 w-full max-w-[34rem] rounded-3xl border border-border bg-surface p-7 shadow-[0_32px_80px_-20px_rgba(20,27,24,0.28)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer sm:top-6 sm:right-6"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          Welcome to keigap
        </p>

        <h2
          id={titleId}
          className="mt-4 pr-8 font-serif text-3xl font-normal tracking-tight text-foreground sm:text-[2.125rem] sm:leading-[1.15]"
        >
          A first step towards your next chapter.
        </h2>

        <p
          id={descriptionId}
          className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]"
        >
          Create a temporary account and complete a written questionnaire. You
          can explore general pages now; Resources, Scholarships, Community, and
          member contact unlock after approval.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <ButtonLink
            href={startHref}
            variant="primary"
            size="lg"
            onClick={closeOnNavigate ? onClose : undefined}
          >
            <span>{startLabel}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>

          <Button type="button" variant="outline" size="lg" onClick={onClose}>
            Explore first
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted">
          Already have an account?{" "}
          <Link
            href={ROUTES.signin}
            onClick={closeOnNavigate ? onClose : undefined}
            className="font-semibold text-foreground transition-colors hover:text-brand"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

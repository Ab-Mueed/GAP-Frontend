"use client";

import { useRouter } from "next/navigation";
import {
  Button,
  ButtonLink,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import {
  APPLICATION_STEP_HREFS,
  ROUTES,
  SAMPLE_ARCHIVED_APPLICATION,
  getScreenById,
} from "@/data/keigap";
import {
  getContinueHref,
  getReviewState,
  startReapplication,
  useApplicationDraft,
} from "@/lib/application";
import { useSampleSession } from "@/lib/session";

interface ReapplyButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * "Revise and reapply" action. Starts a new attempt from the archived
 * details, but never overwrites an application that is already in progress.
 */
export function ReapplyButton({
  variant = "primary",
  size = "md",
  className,
}: ReapplyButtonProps) {
  const archivedScreen = getScreenById("archived");
  const router = useRouter();
  const session = useSampleSession();
  const draft = useApplicationDraft();
  const state = getReviewState(draft, session?.tier);

  if (state === "approved") {
    return (
      <ButtonLink
        href={ROUTES.scholarships}
        variant={variant}
        size={size}
        className={className}
      >
        <span>Open Member Spaces</span>
        <ArrowRightIcon className="h-4 w-4" />
      </ButtonLink>
    );
  }

  if (state === "draft" || state === "under-review") {
    return (
      <ButtonLink
        href={
          state === "draft"
            ? getContinueHref(draft?.completedSteps ?? [])
            : ROUTES.membership.status
        }
        variant={variant}
        size={size}
        className={className}
      >
        <span>
          {state === "draft"
            ? "Continue your new application"
            : "View application status"}
        </span>
        <ArrowRightIcon className="h-4 w-4" />
      </ButtonLink>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        startReapplication(SAMPLE_ARCHIVED_APPLICATION.aboutYou);
        router.push(
          APPLICATION_STEP_HREFS.application ?? ROUTES.membership.application
        );
      }}
    >
      <span>{archivedScreen.cta}</span>
      <ArrowRightIcon className="h-4 w-4" />
    </Button>
  );
}

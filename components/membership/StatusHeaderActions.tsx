"use client";

import { ContinueApplicationButton } from "@/components/membership/ContinueApplicationButton";
import { ButtonLink } from "@/components/ui/Button";
import { ROUTES, getScreenById } from "@/data/keigap";
import { getReviewState, useApplicationDraft } from "@/lib/application";
import { useSampleSession } from "@/lib/session";

/**
 * Header actions for /status. "Continue application" only shows while there
 * is still work for the applicant to do.
 */
export function StatusHeaderActions() {
  const statusScreen = getScreenById("status");
  const session = useSampleSession();
  const draft = useApplicationDraft();
  const state = getReviewState(draft, session?.tier);
  const canContinue = state === "not-started" || state === "draft";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {canContinue ? (
        <ContinueApplicationButton>
          {statusScreen.cta}
        </ContinueApplicationButton>
      ) : null}
      <ButtonLink
        href={ROUTES.membership.gate}
        variant="outline"
        size="md"
      >
        Membership overview
      </ButtonLink>
    </div>
  );
}

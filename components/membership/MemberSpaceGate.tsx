"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, GraduationCapIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import {
  getContinueHref,
  getReviewState,
  useApplicationDraft,
} from "@/lib/application";
import { useSampleSession } from "@/lib/session";

interface MemberSpaceGateProps {
  spaceName: string;
  preview?: ReactNode;
  children: ReactNode;
}

/**
 * Reusable access gate for protected Member Spaces routes
 * (/scholarships, /resources, /guide, /alumni, /community, /messages).
 * Only unlocks once an applicant is approved as a Permanent member.
 */
export function MemberSpaceGate({
  spaceName,
  preview,
  children,
}: MemberSpaceGateProps) {
  const session = useSampleSession();
  const draft = useApplicationDraft();
  const reviewState = getReviewState(draft, session?.tier);

  if (reviewState === "approved") {
    return <>{children}</>;
  }

  const primaryAction =
    reviewState === "under-review"
      ? { label: "Check application status", href: ROUTES.membership.status }
      : reviewState === "draft"
        ? {
            label: "Continue your application",
            href: getContinueHref(draft?.completedSteps ?? []),
          }
        : {
            label: "Start your application",
            href: ROUTES.membership.application,
          };

  return (
    <div className="space-y-12">
      <div className="max-w-2xl rounded-2xl bg-surface-subtle p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <GraduationCapIcon className="h-6 w-6 text-brand/80" />
          {reviewState === "under-review" ? (
            <Badge variant="brand">Application under review</Badge>
          ) : reviewState === "draft" ? (
            <Badge variant="neutral">Application in progress</Badge>
          ) : null}
        </div>

        <h2 className="mt-5 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-[1.875rem] sm:leading-[1.2]">
          Permanent membership unlocks this area.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
          Apply through the written questionnaire and academic review. Once
          approved, you’ll have access to the Alumni Library, application
          resources, scholarships, community discussions, and member contact.
        </p>

        <div className="mt-7 flex flex-col items-start gap-4">
          <ButtonLink href={primaryAction.href} variant="primary" size="lg">
            <span>{primaryAction.label}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>

          <Link
            href="/programs"
            aria-label={`Keep exploring programs while ${spaceName} is locked`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-brand"
          >
            <span>Keep exploring programs</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {preview}
    </div>
  );
}

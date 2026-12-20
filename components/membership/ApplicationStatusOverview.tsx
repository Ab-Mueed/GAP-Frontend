"use client";

import Link from "next/link";
import { ContinueApplicationButton } from "@/components/membership/ContinueApplicationButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import {
  APPLICATION_STEP_HREFS,
  APPLICATION_STEP_IDS,
  ROUTES,
  SAMPLE_REVIEW_FEEDBACK,
  getScreenById,
} from "@/data/keigap";
import { getReviewState, useApplicationDraft } from "@/lib/application";
import { useSampleSession } from "@/lib/session";
import { cn, formatDateTime } from "@/lib/utils";
import type { ApplicationReviewState } from "@/types/keigap";

const STATE_COPY: Record<
  ApplicationReviewState,
  { badge: string; title: string; description: string }
> = {
  "not-started": {
    badge: "Not started",
    title: "You have not started an application yet",
    description:
      "Begin with About you. Your answers are saved in this browser as you go.",
  },
  draft: {
    badge: "Draft · In progress",
    title: "Your application is in progress",
    description:
      "Complete every step, then submit your application for review.",
  },
  "under-review": {
    badge: "Submitted · Under review",
    title: "Your application is with the review team",
    description:
      "Reviewers check your written answers and academic evidence. Their feedback will appear on this page.",
  },
  approved: {
    badge: "Approved · Permanent member",
    title: "Your membership is approved",
    description:
      "Resources, Scholarships, Community and member contact are now unlocked.",
  },
};

const REVIEW_STAGES = [
  {
    label: "Draft",
    description: "Complete the five application steps at your own pace.",
  },
  {
    label: "Submitted",
    description: "Send your answers, documents and declaration for review.",
  },
  {
    label: "Under review",
    description: "Reviewers check your results and supporting evidence.",
  },
  {
    label: "Decision",
    description: "Read the decision and the reviewer’s feedback here.",
  },
] as const;

/** Index of the active REVIEW_STAGES entry for each state (-1: none yet). */
const ACTIVE_STAGE_INDEX: Record<ApplicationReviewState, number> = {
  "not-started": -1,
  draft: 0,
  "under-review": 2,
  approved: 3,
};

/**
 * Application status dashboard: overall review state, per-step progress,
 * the review timeline, and reviewer feedback once a decision exists.
 */
export function ApplicationStatusOverview() {
  const statusScreen = getScreenById("status");
  const session = useSampleSession();
  const draft = useApplicationDraft();

  const state = getReviewState(draft, session?.tier);
  const copy = STATE_COPY[state];
  const isApproved = state === "approved";
  const completedSteps = draft?.completedSteps ?? [];
  const savedCount = isApproved
    ? APPLICATION_STEP_IDS.length
    : completedSteps.length;
  const progressPercent = Math.round(
    (savedCount / APPLICATION_STEP_IDS.length) * 100
  );
  const savedAt = draft?.updatedAt ? formatDateTime(draft.updatedAt) : "";
  const activeStage = ACTIVE_STAGE_INDEX[state];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-6">
        <Card
          padding="lg"
          className={cn(isApproved && "border-brand-border bg-brand-soft/40")}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <Badge variant={isApproved ? "brand" : "neutral"}>
                {copy.badge}
              </Badge>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {copy.title}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                {copy.description}
              </p>
            </div>

            <div className="shrink-0">
              {isApproved ? (
                <ButtonLink href={ROUTES.scholarships} variant="primary" size="md">
                  <span>Open Member Spaces</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
              ) : state === "under-review" ? null : (
                <ContinueApplicationButton>
                  {state === "not-started"
                    ? "Start with About you"
                    : statusScreen.cta}
                </ContinueApplicationButton>
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">
                {savedCount} of {APPLICATION_STEP_IDS.length} steps saved
              </span>
              <span className="text-muted">
                {isApproved
                  ? session?.name
                  : savedAt
                    ? `Last saved ${savedAt}`
                    : "Nothing saved yet"}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Application progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
              className="mt-2 h-2 overflow-hidden rounded-full bg-surface-subtle"
            >
              <div
                className="h-full rounded-full bg-brand transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Application steps
          </h2>
          <ul className="mt-4 divide-y divide-border">
            {APPLICATION_STEP_IDS.map((stepId, index) => {
              const step = getScreenById(stepId);
              const href = APPLICATION_STEP_HREFS[stepId];
              const isSaved = isApproved || completedSteps.includes(stepId);
              const statusLabel = isSaved
                ? "Saved"
                : href
                  ? "To do"
                  : "Coming soon";

              return (
                <li
                  key={stepId}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                        isSaved
                          ? "bg-brand text-white"
                          : "bg-surface-subtle text-muted"
                      )}
                    >
                      {isSaved ? (
                        <CheckCircleIcon className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {step.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 pl-10 sm:pl-0">
                    <Badge variant={isSaved ? "brand" : "outline"}>
                      {statusLabel}
                    </Badge>
                    {href && !isApproved ? (
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
                      >
                        <span>{isSaved ? "Edit" : "Open"}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <aside className="space-y-6">
        <Card padding="md">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Reviewer feedback
          </p>
          {isApproved ? (
            <div className="mt-3">
              <Badge variant="brand">{SAMPLE_REVIEW_FEEDBACK.decision}</Badge>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                {SAMPLE_REVIEW_FEEDBACK.summary}
              </p>
              <ul className="mt-3 space-y-2">
                {SAMPLE_REVIEW_FEEDBACK.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                  >
                    <CheckCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border pt-3 text-xs text-muted">
                {SAMPLE_REVIEW_FEEDBACK.reviewer}
              </p>
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-2.5">
              <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <p className="text-sm leading-relaxed text-muted">
                {state === "under-review"
                  ? "No feedback yet. You will see the reviewer’s decision and notes here."
                  : "Feedback appears here after you submit your application for review."}
              </p>
            </div>
          )}
        </Card>

        <Card padding="md">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            How review works
          </p>
          <ol className="mt-4 space-y-4">
            {REVIEW_STAGES.map((stage, index) => {
              const isDone =
                index < activeStage || (isApproved && index === activeStage);
              const isActive = index === activeStage && !isApproved;

              return (
                <li
                  key={stage.label}
                  aria-current={isActive ? "step" : undefined}
                  className="flex gap-3"
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                      isDone
                        ? "bg-brand text-white"
                        : isActive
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
                  <div>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        isActive ? "text-brand" : "text-foreground"
                      )}
                    >
                      {stage.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {stage.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>

        <Card padding="md" className="bg-surface-subtle/65">
          <p className="text-sm font-medium text-foreground">
            Applied before?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Read an earlier decision, see what to revise and start a new
            attempt.
          </p>
          <Link
            href={ROUTES.membership.archived}
            className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
          >
            <span>Archived and reapply</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </Card>
      </aside>
    </div>
  );
}

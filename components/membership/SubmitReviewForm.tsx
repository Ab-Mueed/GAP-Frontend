"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import {
  FIELD_LABELS,
  ROUTES,
  getScreenById,
} from "@/data/keigap";
import {
  submitMembershipApplication,
  useApplicationDraft,
  useHasHydrated,
} from "@/lib/application";
import { useSampleSession } from "@/lib/session";

/**
 * Step 5 (/submit): Review Steps 1–4, accept the accuracy declaration, and
 * submit the application for review.
 */
export function SubmitReviewForm() {
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <Card padding="lg" className="min-h-[26rem] animate-pulse rounded-2xl">
        <div className="h-5 w-44 rounded bg-surface-subtle" />
        <div className="mt-6 space-y-4">
          <div className="h-24 rounded-xl bg-surface-subtle" />
          <div className="h-24 rounded-xl bg-surface-subtle" />
        </div>
      </Card>
    );
  }

  return <SubmitReviewFormInner />;
}

function SubmitReviewFormInner() {
  const router = useRouter();
  const screen = getScreenById("submit");
  const draft = useApplicationDraft();
  const session = useSampleSession();

  const [declared, setDeclared] = useState(
    () => draft?.declarationAccepted ?? false
  );
  const [error, setError] = useState<string | null>(null);

  const completed = draft?.completedSteps ?? [];
  const isSubmitted = completed.includes("submit");

  const prerequisiteSteps = [
    {
      id: "application",
      label: "About you",
      href: ROUTES.membership.application,
      done: completed.includes("application") && Boolean(draft?.aboutYou),
    },
    {
      id: "academics",
      label: "Academic details",
      href: ROUTES.membership.academics,
      done: completed.includes("academics") && Boolean(draft?.academics),
    },
    {
      id: "interview",
      label: "Written questionnaire",
      href: ROUTES.membership.interview,
      done: completed.includes("interview") && Boolean(draft?.interview),
    },
    {
      id: "documents",
      label: "Academic documents",
      href: ROUTES.membership.documents,
      done:
        completed.includes("documents") &&
        (draft?.documents?.length ?? 0) > 0,
    },
  ] as const;

  const missingSteps = prerequisiteSteps.filter((step) => !step.done);
  const allReady = missingSteps.length === 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!allReady) {
      setError(
        "Complete every earlier step before submitting your application."
      );
      return;
    }
    if (!declared) {
      setError("Confirm the accuracy declaration before submitting.");
      return;
    }

    submitMembershipApplication(session?.email);
    router.push(ROUTES.membership.status);
  }

  if (isSubmitted) {
    return (
      <Card padding="lg" className="rounded-2xl bg-surface-subtle">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
            <CheckCircleIcon className="h-5 w-5" />
          </span>
          <div>
            <Badge variant="brand">Submitted · Under review</Badge>
            <h2 className="mt-2.5 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              Your application is with the review team
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Track progress on Application status or preview how reviewers
              verify it inside the Admin queue.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={ROUTES.membership.status}
                variant="primary"
                size="md"
              >
                <span>View application status</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </ButtonLink>
              <ButtonLink
                href={ROUTES.admin.root}
                variant="outline"
                size="md"
              >
                Preview in Admin queue
              </ButtonLink>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="lg" className="rounded-2xl">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Step 5 of 5 · {screen.name}
          </p>
          <Badge variant={allReady ? "brand" : "neutral"}>
            {allReady
              ? "Ready to submit"
              : `${missingSteps.length} ${missingSteps.length === 1 ? "step" : "steps"} remaining`}
          </Badge>
        </div>

        <div className="space-y-4">
          <ReviewBlock
            title="1. About you"
            editHref={ROUTES.membership.application}
            complete={prerequisiteSteps[0].done}
          >
            {draft?.aboutYou ? (
              <dl className="grid gap-3 text-xs sm:grid-cols-2">
                <SummaryPair
                  label={FIELD_LABELS.name}
                  value={draft.aboutYou.name}
                />
                <SummaryPair
                  label={FIELD_LABELS.location}
                  value={draft.aboutYou.location}
                />
                <SummaryPair
                  label={FIELD_LABELS.degree}
                  value={draft.aboutYou.degree}
                />
                <SummaryPair
                  label={FIELD_LABELS.subject}
                  value={draft.aboutYou.subject}
                />
                <SummaryPair
                  label={FIELD_LABELS.countries}
                  value={draft.aboutYou.countries.join(", ")}
                />
              </dl>
            ) : (
              <p className="text-xs text-muted">Not completed yet.</p>
            )}
          </ReviewBlock>

          <ReviewBlock
            title="2. Academic details"
            editHref={ROUTES.membership.academics}
            complete={prerequisiteSteps[1].done}
          >
            {draft?.academics ? (
              <dl className="grid gap-3 text-xs sm:grid-cols-2">
                <SummaryPair
                  label={FIELD_LABELS.qualification}
                  value={draft.academics.qualification}
                />
                <SummaryPair
                  label={FIELD_LABELS.institution}
                  value={draft.academics.institution}
                />
                <SummaryPair
                  label={FIELD_LABELS.score}
                  value={`${draft.academics.score} (${draft.academics.equivalentPercent}%)`}
                />
                <SummaryPair
                  label={FIELD_LABELS.basis}
                  value={draft.academics.conversionBasis}
                />
              </dl>
            ) : (
              <p className="text-xs text-muted">Not completed yet.</p>
            )}
          </ReviewBlock>

          <ReviewBlock
            title="3. Written questionnaire"
            editHref={ROUTES.membership.interview}
            complete={prerequisiteSteps[2].done}
          >
            {draft?.interview ? (
              <div className="space-y-2 text-xs text-muted">
                <p>
                  <span className="font-medium text-foreground">
                    Study direction:{" "}
                  </span>
                  {draft.interview.motivation}
                </p>
                <p>
                  <span className="font-medium text-foreground">
                    Shortlist criteria:{" "}
                  </span>
                  {draft.interview.shortlistApproach}
                </p>
              </div>
            ) : (
              <p className="text-xs text-muted">Not completed yet.</p>
            )}
          </ReviewBlock>

          <ReviewBlock
            title="4. Academic documents"
            editHref={ROUTES.membership.documents}
            complete={prerequisiteSteps[3].done}
          >
            {draft?.documents && draft.documents.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-foreground">
                {draft.documents.map((doc) => (
                  <li key={doc.id} className="flex items-center gap-2">
                    <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>
                      {doc.kind}:{" "}
                      <span className="text-muted">{doc.fileName}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">No documents attached yet.</p>
            )}
          </ReviewBlock>
        </div>

        <label className="flex items-start gap-3 rounded-xl bg-surface-subtle p-4 text-xs leading-relaxed text-foreground sm:text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={declared}
            onChange={(event) => {
              setDeclared(event.target.checked);
              setError(null);
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong accent-brand"
          />
          <span>
            I confirm that my academic details, equivalent percentage, written
            questionnaire answers, and supporting documents are accurate and in
            my own words.
          </span>
        </label>

        {error ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink
            href={ROUTES.membership.documents}
            variant="ghost"
            size="md"
          >
            Back to Documents
          </ButtonLink>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!allReady}
          >
            <span>{screen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </div>
      </form>
    </Card>
  );
}

function ReviewBlock({
  title,
  editHref,
  complete,
  children,
}: {
  title: string;
  editHref: string;
  complete: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          <Badge variant={complete ? "brand" : "outline"}>
            {complete ? "Complete" : "Incomplete"}
          </Badge>
        </div>
        <Link
          href={editHref}
          className="text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          {complete ? "Edit" : "Complete step"}
        </Link>
      </div>
      {children}
    </div>
  );
}

function SummaryPair({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium text-foreground">{value}</dd>
    </div>
  );
}

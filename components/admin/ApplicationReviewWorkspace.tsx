"use client";

import { useState } from "react";
import { AdminStatusPill } from "@/components/admin/AdminStatusPill";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { FIELD_LABELS, ROUTES, getScreenById } from "@/data/keigap";
import { updateApplicationDecision, useAdminState } from "@/lib/admin";
import { cn } from "@/lib/utils";

interface ApplicationReviewWorkspaceProps {
  applicationId: string;
}

/**
 * Detailed student application review workspace (/admin/applications/[id]).
 */
export function ApplicationReviewWorkspace({
  applicationId,
}: ApplicationReviewWorkspaceProps) {
  const reviewScreen = getScreenById("admin-review");
  const { applications } = useAdminState();
  const application = applications.find((item) => item.id === applicationId);

  const [draftNote, setDraftNote] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const note = draftNote ?? application?.reviewerNote ?? "";

  if (!application) {
    return (
      <Card padding="lg" className="max-w-xl">
        <h2 className="font-serif text-2xl font-normal text-foreground">
          Application not found
        </h2>
        <p className="mt-2 text-sm text-muted">
          Return to the student applications queue to select another record.
        </p>
        <div className="mt-5">
          <ButtonLink href={ROUTES.admin.root} variant="outline" size="md">
            Back to queue
          </ButtonLink>
        </div>
      </Card>
    );
  }

  const meets75Threshold = application.equivalentPercent >= 75;

  function handleDecision(nextStatus: "approved" | "revision") {
    if (!application) return;
    const defaultNote =
      nextStatus === "approved"
        ? "Academic percentage meets the 75% requirement and written answers are verified."
        : "Please attach clear official academic evidence confirming 75%+ equivalence.";
    const resolvedNote = note.trim() || defaultNote;
    updateApplicationDecision(application.id, nextStatus, resolvedNote);
    setDraftNote(resolvedNote);
    setFeedbackBanner(
      nextStatus === "approved"
        ? "Permanent membership approved for this applicant."
        : "Revision request saved with your feedback."
    );
  }

  const personalRows = [
    { label: FIELD_LABELS.name, value: application.name },
    { label: FIELD_LABELS.location, value: application.location },
    { label: FIELD_LABELS.degree, value: application.degree },
    { label: FIELD_LABELS.subject, value: application.subject },
    {
      label: FIELD_LABELS.countries,
      value: application.countries.join(", "),
    },
    { label: "Email", value: application.email },
  ];

  const academicRows = [
    { label: FIELD_LABELS.qualification, value: application.qualification },
    { label: FIELD_LABELS.institution, value: application.institution },
    { label: FIELD_LABELS.score, value: application.score },
    { label: FIELD_LABELS.scale, value: application.scale },
    {
      label: FIELD_LABELS.equivalent,
      value: `${application.equivalentPercent}%`,
    },
    { label: FIELD_LABELS.basis, value: application.conversionBasis },
  ];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-6 lg:col-span-8">
        <Card padding="lg" className="rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AdminStatusPill status={application.status} />
            <span className="text-xs text-muted">
              {application.submittedLabel}
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-foreground">
            {application.name}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4" />
              {application.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCapIcon className="h-4 w-4 text-brand" />
              {application.degree} · {application.subject}
            </span>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            {personalRows.map((row) => (
              <div key={row.label}>
                <dt className="text-xs text-muted">{row.label}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card padding="lg" className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Academic verification
              </p>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  meets75Threshold
                    ? "bg-brand-soft text-brand"
                    : "bg-red-50 text-red-700"
                )}
              >
                {meets75Threshold
                  ? `Meets 75%+ threshold (${application.equivalentPercent}%)`
                  : `Below 75% threshold (${application.equivalentPercent}%)`}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground">
              Results &amp; conversion basis
            </h3>
          </CardHeader>

          <CardContent className="mt-4">
            <dl className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
              {academicRows.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-muted">{row.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Supporting evidence
              </p>
              <ul className="mt-3 space-y-2.5">
                {application.documents.map((doc) => (
                  <li
                    key={doc.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-surface-subtle px-4 py-3 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-foreground">
                      {doc.name}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-semibold",
                        doc.verified ? "text-brand" : "text-muted"
                      )}
                    >
                      {doc.verified ? "Verified file" : "Needs confirmation"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card padding="lg" className="rounded-2xl">
          <CardHeader>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Written questionnaire
            </p>
            <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground">
              Applicant responses
            </h3>
          </CardHeader>

          <CardContent className="mt-4 space-y-4">
            {application.answers.map((entry) => (
              <div
                key={entry.prompt}
                className="rounded-xl border border-border bg-background p-4"
              >
                <p className="text-xs font-semibold text-foreground">
                  {entry.prompt}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {entry.answer}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24 lg:col-span-4">
        <Card padding="lg" className="rounded-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Reviewer decision
          </p>
          <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground">
            Record decision
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Decisions update the sample queue locally in your browser.
          </p>

          {feedbackBanner ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-brand-soft/75 p-3.5 text-xs text-foreground">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{feedbackBanner}</span>
            </div>
          ) : null}

          <div className="mt-5 space-y-4">
            <FormField
              id="reviewer-note"
              label="Feedback for applicant"
              hint="Visible on the applicant's /status page once reviewed."
            >
              <TextareaInput
                id="reviewer-note"
                rows={4}
                placeholder="Write constructive feedback on academic evidence and questionnaire answers..."
                value={note}
                onChange={(event) => {
                  setDraftNote(event.target.value);
                  setFeedbackBanner(null);
                }}
              />
            </FormField>

            <div className="flex flex-col gap-2.5">
              <Button
                type="button"
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => handleDecision("approved")}
              >
                <span>{reviewScreen.cta}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                className="w-full"
                onClick={() => handleDecision("revision")}
              >
                Request revision
              </Button>

              <ButtonLink
                href={ROUTES.admin.root}
                variant="ghost"
                size="sm"
                className="w-full"
              >
                Back to application queue
              </ButtonLink>
            </div>
          </div>
        </Card>
      </aside>
    </div>
  );
}

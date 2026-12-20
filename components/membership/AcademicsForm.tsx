"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  FormField,
  SelectInput,
  TextInput,
} from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { FIELD_LABELS, ROUTES, getScreenById } from "@/data/keigap";
import {
  saveAcademics,
  useApplicationDraft,
  useHasHydrated,
} from "@/lib/application";
import { cn, formatDateTime } from "@/lib/utils";
import type { AcademicDetails } from "@/types/keigap";

const GRADING_SCALES = [
  "Percentage (%)",
  "10-point CGPA",
  "4-point GPA",
  "UK / European Classification",
  "Other official scale",
] as const;

const EMPTY_ACADEMICS: AcademicDetails = {
  qualification: "",
  institution: "",
  score: "",
  scale: "Percentage (%)",
  graduation: "",
  equivalentPercent: "",
  conversionBasis: "",
  graduated: false,
};

type ErrorKey = keyof Omit<AcademicDetails, "graduated">;
type FieldErrors = Partial<Record<ErrorKey, string>>;

function validateAcademics(details: AcademicDetails): FieldErrors {
  const errors: FieldErrors = {};
  if (!details.qualification.trim()) {
    errors.qualification = "Enter your latest or ongoing qualification.";
  }
  if (!details.institution.trim()) {
    errors.institution = "Enter your school, college, or university.";
  }
  if (!details.score.trim()) {
    errors.score = "Enter the score or CGPA achieved.";
  }
  if (!details.graduation.trim()) {
    errors.graduation = "Enter your graduation year or expected date.";
  }
  const pct = Number.parseFloat(details.equivalentPercent);
  if (
    !details.equivalentPercent.trim() ||
    !Number.isFinite(pct) ||
    pct < 0 ||
    pct > 100
  ) {
    errors.equivalentPercent = "Enter a valid percentage between 0 and 100.";
  } else if (pct < 75) {
    errors.equivalentPercent =
      "Permanent membership approval requires at least 75% equivalent.";
  }
  if (!details.conversionBasis.trim()) {
    errors.conversionBasis =
      "Explain the official marksheet or conversion formula.";
  }
  return errors;
}

/**
 * Step 2 (/academics): Academic details and 75%+ eligibility verification.
 */
export function AcademicsForm() {
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <Card padding="lg" className="min-h-[26rem] animate-pulse rounded-2xl">
        <div className="h-5 w-40 rounded bg-surface-subtle" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="h-11 rounded-lg bg-surface-subtle" />
          <div className="h-11 rounded-lg bg-surface-subtle" />
        </div>
      </Card>
    );
  }

  return <AcademicsFormInner />;
}

function AcademicsFormInner() {
  const router = useRouter();
  const screen = getScreenById("academics");
  const draft = useApplicationDraft();

  const [form, setForm] = useState<AcademicDetails>(
    () => draft?.academics ?? EMPTY_ACADEMICS
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);

  const parsedPct = Number.parseFloat(form.equivalentPercent);
  const hasValidPct = Number.isFinite(parsedPct);
  const meets75 = hasValidPct && parsedPct >= 75;
  const savedAt = draft?.updatedAt ? formatDateTime(draft.updatedAt) : "";

  function updateField<K extends keyof AcademicDetails>(
    key: K,
    value: AcademicDetails[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (draftSaved) setDraftSaved(false);
  }

  function handleSaveDraft() {
    const stillValid = Object.keys(validateAcademics(form)).length === 0;
    const isComplete = draft?.completedSteps.includes("academics") ?? false;
    saveAcademics(form, { markComplete: isComplete && stillValid });
    setDraftSaved(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateAcademics(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    saveAcademics(form, { markComplete: true });
    router.push(ROUTES.membership.interview);
  }

  return (
    <Card padding="lg" className="rounded-2xl">
      <form
        id="academics-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Step 2 of 5 · {screen.name}
          </p>
          {savedAt ? (
            <span className="text-xs text-muted">Last saved {savedAt}</span>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="acad-qualification"
            label={FIELD_LABELS.qualification}
            required
            error={errors.qualification}
          >
            <TextInput
              id="acad-qualification"
              placeholder="e.g. Class 12 / B.Tech CSE / B.A. Honours"
              value={form.qualification}
              hasError={Boolean(errors.qualification)}
              onChange={(event) =>
                updateField("qualification", event.target.value)
              }
            />
          </FormField>

          <FormField
            id="acad-institution"
            label={FIELD_LABELS.institution}
            required
            error={errors.institution}
          >
            <TextInput
              id="acad-institution"
              placeholder="e.g. NIT Srinagar / University of Kashmir"
              value={form.institution}
              hasError={Boolean(errors.institution)}
              onChange={(event) =>
                updateField("institution", event.target.value)
              }
            />
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            id="acad-score"
            label={FIELD_LABELS.score}
            required
            error={errors.score}
          >
            <TextInput
              id="acad-score"
              placeholder="e.g. 8.4 CGPA or 420/500"
              value={form.score}
              hasError={Boolean(errors.score)}
              onChange={(event) => updateField("score", event.target.value)}
            />
          </FormField>

          <FormField id="acad-scale" label={FIELD_LABELS.scale} required>
            <SelectInput
              id="acad-scale"
              value={form.scale}
              onChange={(event) => updateField("scale", event.target.value)}
            >
              {GRADING_SCALES.map((scale) => (
                <option key={scale} value={scale}>
                  {scale}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <FormField
            id="acad-graduation"
            label={FIELD_LABELS.graduation}
            required
            error={errors.graduation}
          >
            <TextInput
              id="acad-graduation"
              placeholder="e.g. June 2026"
              value={form.graduation}
              hasError={Boolean(errors.graduation)}
              onChange={(event) =>
                updateField("graduation", event.target.value)
              }
            />
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="acad-equivalent"
            label={FIELD_LABELS.equivalent}
            required
            hint="Enter numerical value from 0 to 100 (minimum 75 required)."
            error={errors.equivalentPercent}
          >
            <TextInput
              id="acad-equivalent"
              type="number"
              min={0}
              max={100}
              step="0.1"
              placeholder="e.g. 81.5"
              value={form.equivalentPercent}
              hasError={Boolean(errors.equivalentPercent)}
              onChange={(event) =>
                updateField("equivalentPercent", event.target.value)
              }
            />
          </FormField>

          <FormField
            id="acad-basis"
            label={FIELD_LABELS.basis}
            required
            hint="Reference your university formula or direct marksheet %"
            error={errors.conversionBasis}
          >
            <TextInput
              id="acad-basis"
              placeholder="e.g. Official CGPA × 10 − 5 certificate"
              value={form.conversionBasis}
              hasError={Boolean(errors.conversionBasis)}
              onChange={(event) =>
                updateField("conversionBasis", event.target.value)
              }
            />
          </FormField>
        </div>

        <label className="flex items-center gap-3 rounded-xl bg-surface-subtle p-4 text-sm text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={form.graduated}
            onChange={(event) => updateField("graduated", event.target.checked)}
            className="h-4 w-4 rounded border-border-strong accent-brand"
          />
          <span>
            I have already graduated (qualification certificate will also be
            requested in Step 4).
          </span>
        </label>

        {hasValidPct ? (
          <div
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-medium",
              meets75
                ? "bg-brand-soft text-brand"
                : "bg-red-50 text-red-700"
            )}
          >
            <CheckCircleIcon className="h-4 w-4 shrink-0" />
            <span>
              {meets75
                ? `${parsedPct}% meets the 75% minimum academic requirement.`
                : `${parsedPct}% is below the 75% threshold for permanent membership approval.`}
            </span>
          </div>
        ) : null}

        {draftSaved ? (
          <p className="text-xs font-medium text-brand">
            Academic draft saved in this browser.
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <ButtonLink
              href={ROUTES.membership.application}
              variant="ghost"
              size="md"
            >
              Back to About you
            </ButtonLink>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleSaveDraft}
            >
              Save draft
            </Button>
          </div>

          <Button type="submit" variant="primary" size="md">
            <span>{screen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </div>
      </form>
    </Card>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";
import {
  saveInterview,
  useApplicationDraft,
  useHasHydrated,
} from "@/lib/application";
import { formatDateTime } from "@/lib/utils";
import type { WrittenInterviewDetails } from "@/types/keigap";

const EMPTY_INTERVIEW: WrittenInterviewDetails = {
  motivation: "",
  shortlistApproach: "",
  timelinePlan: "",
};

type FieldErrors = Partial<Record<keyof WrittenInterviewDetails, string>>;

function validateInterview(details: WrittenInterviewDetails): FieldErrors {
  const errors: FieldErrors = {};
  if (details.motivation.trim().length < 20) {
    errors.motivation =
      "Write at least 20 characters explaining your study direction.";
  }
  if (details.shortlistApproach.trim().length < 20) {
    errors.shortlistApproach =
      "Write at least 20 characters describing how you are researching universities.";
  }
  if (details.timelinePlan.trim().length < 20) {
    errors.timelinePlan =
      "Write at least 20 characters outlining your preparation milestones.";
  }
  return errors;
}

/**
 * Step 3 (/interview): Written questionnaire ("written interview").
 */
export function InterviewForm() {
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <Card padding="lg" className="min-h-[26rem] animate-pulse rounded-2xl">
        <div className="h-5 w-44 rounded bg-surface-subtle" />
        <div className="mt-6 space-y-4">
          <div className="h-24 rounded-lg bg-surface-subtle" />
          <div className="h-24 rounded-lg bg-surface-subtle" />
        </div>
      </Card>
    );
  }

  return <InterviewFormInner />;
}

function InterviewFormInner() {
  const router = useRouter();
  const screen = getScreenById("interview");
  const draft = useApplicationDraft();

  const [form, setForm] = useState<WrittenInterviewDetails>(
    () => draft?.interview ?? EMPTY_INTERVIEW
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);

  const savedAt = draft?.updatedAt ? formatDateTime(draft.updatedAt) : "";

  function updateField(
    key: keyof WrittenInterviewDetails,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (draftSaved) setDraftSaved(false);
  }

  function handleSaveDraft() {
    const stillValid = Object.keys(validateInterview(form)).length === 0;
    const isComplete = draft?.completedSteps.includes("interview") ?? false;
    saveInterview(form, { markComplete: isComplete && stillValid });
    setDraftSaved(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateInterview(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    saveInterview(form, { markComplete: true });
    router.push(ROUTES.membership.documents);
  }

  return (
    <Card padding="lg" className="rounded-2xl">
      <form
        id="interview-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Step 3 of 5 · {screen.name}
          </p>
          {savedAt ? (
            <span className="text-xs text-muted">Last saved {savedAt}</span>
          ) : null}
        </div>

        <FormField
          id="int-motivation"
          label="1. Why are you pursuing this degree and these destination countries?"
          required
          hint="Share specific academic interests, career goals, or funding priorities."
          error={errors.motivation}
        >
          <TextareaInput
            id="int-motivation"
            rows={4}
            placeholder="Write in your own words..."
            value={form.motivation}
            hasError={Boolean(errors.motivation)}
            onChange={(event) => updateField("motivation", event.target.value)}
          />
        </FormField>

        <FormField
          id="int-shortlist"
          label="2. How are you building and verifying your university shortlist?"
          required
          hint="Tell reviewers what criteria matter most (tuition, research modules, scholarships, entry rules)."
          error={errors.shortlistApproach}
        >
          <TextareaInput
            id="int-shortlist"
            rows={4}
            placeholder="Explain how you evaluate programmes..."
            value={form.shortlistApproach}
            hasError={Boolean(errors.shortlistApproach)}
            onChange={(event) =>
              updateField("shortlistApproach", event.target.value)
            }
          />
        </FormField>

        <FormField
          id="int-timeline"
          label="3. What are your main preparation milestones over the next 6 months?"
          required
          hint="Include language exams, references, transcript verification, or scholarship windows."
          error={errors.timelinePlan}
        >
          <TextareaInput
            id="int-timeline"
            rows={4}
            placeholder="Outline your upcoming steps..."
            value={form.timelinePlan}
            hasError={Boolean(errors.timelinePlan)}
            onChange={(event) =>
              updateField("timelinePlan", event.target.value)
            }
          />
        </FormField>

        {draftSaved ? (
          <p className="text-xs font-medium text-brand">
            Questionnaire draft saved in this browser.
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <ButtonLink
              href={ROUTES.membership.academics}
              variant="ghost"
              size="md"
            >
              Back to Academics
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

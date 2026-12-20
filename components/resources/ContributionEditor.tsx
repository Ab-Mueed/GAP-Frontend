"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AttachmentManager } from "@/components/resources/AttachmentManager";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  FormField,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { ChipSelect } from "@/components/ui/ChipSelect";
import {
  DEGREE_OPTIONS,
  FIELD_LABELS,
  JOURNEY_SECTIONS,
  ROUTES,
  SUBJECT_SUGGESTIONS,
  getScreenById,
} from "@/data/keigap";
import {
  consumeActiveContribution,
  createEmptySections,
  saveContribution,
  useContributions,
  type ContributionStatus,
  type JourneyContribution,
} from "@/lib/contributions";
import type { DegreeLevel, JourneySectionKey } from "@/types/keigap";

const SECTION_PROMPTS: Record<JourneySectionKey, string> = {
  background: "What degree or school background did you start from?",
  shortlist: "How did you compare courses, research fit, and living costs?",
  timeline: "How did you plan backwards from official deadlines and referees?",
  application: "What transcripts, statements, or references did you prepare?",
  funding: "Which official scholarships or backup budgets did you explore?",
  costs: "Share realistic budgeting notes (include currency and year if known).",
  arrival: "What helped when researching visa, housing, and arrival guidance?",
  lessons: "What key advice would you pass on to the next applicant?",
};

function createEmptyDraft(id: string): JourneyContribution {
  return {
    id,
    title: "",
    university: "",
    country: "",
    degree: "Master’s",
    subject: "",
    intake: "2026 example",
    sections: createEmptySections(),
    attachments: [],
    privacyConfirmed: false,
    status: "Draft",
    updatedAt: "",
  };
}

/**
 * Structured Alumni Library contribution editor reusing FormField, ChipSelect,
 * AttachmentManager, JOURNEY_SECTIONS, and local contributions persistence.
 */
export function ContributionEditor() {
  const editScreen = getScreenById("journey-edit");
  const filesScreen = getScreenById("journey-files");
  const contributions = useContributions();

  const [draft, setDraft] = useState<JourneyContribution>(
    () => consumeActiveContribution() ?? createEmptyDraft("contribution-1")
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<{
    status: ContributionStatus;
    message: string;
  } | null>(null);

  const sectionEntries = Object.entries(JOURNEY_SECTIONS) as [
    JourneySectionKey,
    string,
  ][];

  const completedSectionCount = useMemo(
    () =>
      sectionEntries.filter(([key]) => draft.sections[key].trim().length > 0)
        .length,
    [draft.sections, sectionEntries]
  );

  function handleLoadExisting(item: JourneyContribution) {
    setDraft(item);
    setErrors({});
    setNotice(null);
  }

  function handleStartNew() {
    const nextIndex = contributions.length + 1;
    setDraft(createEmptyDraft(`contribution-${nextIndex}`));
    setErrors({});
    setNotice(null);
  }

  function handleSaveDraft() {
    const updated: JourneyContribution = {
      ...draft,
      title: draft.title.trim() || "Untitled alumni journey",
      status: "Draft",
      updatedAt: new Date().toISOString(),
    };
    saveContribution(updated);
    setDraft(updated);
    setErrors({});
    setNotice({
      status: "Draft",
      message: "Draft saved locally in your browser. You can return anytime.",
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!draft.title.trim()) nextErrors.title = "Add a title for your journey.";
    if (!draft.university.trim())
      nextErrors.university = "Enter the university name.";
    if (!draft.country.trim()) nextErrors.country = "Enter the country.";
    if (!draft.subject.trim()) nextErrors.subject = "Enter the subject area.";
    if (!draft.sections.background.trim())
      nextErrors.background = "Please complete your starting point.";
    if (!draft.sections.lessons.trim())
      nextErrors.lessons = "Please share at least one lesson or piece of advice.";
    if (!draft.privacyConfirmed) {
      nextErrors.privacyConfirmed =
        "Confirm that private identifiers are removed and you have permission to share.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setNotice(null);
      return;
    }

    const submitted: JourneyContribution = {
      ...draft,
      title: draft.title.trim(),
      university: draft.university.trim(),
      country: draft.country.trim(),
      subject: draft.subject.trim(),
      status: "In review",
      updatedAt: new Date().toISOString(),
    };

    saveContribution(submitted);
    setDraft(submitted);
    setErrors({});
    setNotice({
      status: "In review",
      message:
        "Submitted for reviewer check (usefulness, personal information, and sharing rights).",
    });
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <form
        id="contribution-editor-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-8 lg:col-span-8"
      >
        {notice ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/70 p-4"
          >
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Status: {notice.status}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {notice.message}
              </p>
            </div>
          </div>
        ) : null}

        <Card padding="lg">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="brand">1 · Journey summary</Badge>
              <Badge variant="neutral">{draft.status}</Badge>
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Basic details
            </h2>
          </CardHeader>

          <CardContent className="mt-5 space-y-5">
            <FormField
              id="contrib-title"
              label="Journey title"
              required
              error={errors.title}
            >
              <TextInput
                id="contrib-title"
                value={draft.title}
                hasError={Boolean(errors.title)}
                placeholder="e.g. A master’s journey in Germany"
                onChange={(event) => {
                  setDraft((prev) => ({ ...prev, title: event.target.value }));
                  setErrors((prev) => ({ ...prev, title: "" }));
                }}
              />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="contrib-university"
                label={FIELD_LABELS.university}
                required
                error={errors.university}
              >
                <TextInput
                  id="contrib-university"
                  value={draft.university}
                  hasError={Boolean(errors.university)}
                  placeholder="e.g. Technical University of Munich"
                  onChange={(event) => {
                    setDraft((prev) => ({
                      ...prev,
                      university: event.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, university: "" }));
                  }}
                />
              </FormField>

              <FormField
                id="contrib-country"
                label={FIELD_LABELS.country}
                required
                error={errors.country}
              >
                <TextInput
                  id="contrib-country"
                  value={draft.country}
                  hasError={Boolean(errors.country)}
                  placeholder="e.g. Germany"
                  onChange={(event) => {
                    setDraft((prev) => ({
                      ...prev,
                      country: event.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, country: "" }));
                  }}
                />
              </FormField>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="contrib-degree" label={FIELD_LABELS.degree} required>
                <ChipSelect
                  ariaLabel={FIELD_LABELS.degree}
                  options={DEGREE_OPTIONS}
                  value={draft.degree}
                  onChange={(degree: DegreeLevel) =>
                    setDraft((prev) => ({ ...prev, degree }))
                  }
                />
              </FormField>

              <FormField id="contrib-intake" label="Intake / cohort year">
                <TextInput
                  id="contrib-intake"
                  value={draft.intake}
                  placeholder="e.g. 2025 example"
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, intake: event.target.value }))
                  }
                />
              </FormField>
            </div>

            <FormField
              id="contrib-subject"
              label={FIELD_LABELS.subject}
              required
              error={errors.subject}
            >
              <TextInput
                id="contrib-subject"
                value={draft.subject}
                hasError={Boolean(errors.subject)}
                placeholder="e.g. Computer science"
                onChange={(event) => {
                  setDraft((prev) => ({ ...prev, subject: event.target.value }));
                  setErrors((prev) => ({ ...prev, subject: "" }));
                }}
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUBJECT_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setDraft((prev) => ({ ...prev, subject: suggestion }));
                      setErrors((prev) => ({ ...prev, subject: "" }));
                    }}
                    className="rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs text-muted transition-colors hover:border-brand-border hover:text-brand cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </FormField>
          </CardContent>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="brand">2 · Shared 8-section template</Badge>
              <span className="text-xs font-medium text-muted">
                {completedSectionCount} of {sectionEntries.length} completed
              </span>
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Your structured story
            </h2>
            <p className="text-sm text-muted">
              Using the same eight sections makes journeys easy to compare.
            </p>
          </CardHeader>

          <CardContent className="mt-5 space-y-5">
            {sectionEntries.map(([key, label], index) => {
              const isRequired = key === "background" || key === "lessons";
              return (
                <FormField
                  key={key}
                  id={`contrib-section-${key}`}
                  label={`${index + 1}. ${label}`}
                  required={isRequired}
                  hint={SECTION_PROMPTS[key]}
                  error={errors[key]}
                >
                  <TextareaInput
                    id={`contrib-section-${key}`}
                    rows={3}
                    value={draft.sections[key]}
                    hasError={Boolean(errors[key])}
                    placeholder={SECTION_PROMPTS[key]}
                    onChange={(event) => {
                      const nextVal = event.target.value;
                      setDraft((prev) => ({
                        ...prev,
                        sections: { ...prev.sections, [key]: nextVal },
                      }));
                      if (errors[key]) {
                        setErrors((prev) => ({ ...prev, [key]: "" }));
                      }
                    }}
                  />
                </FormField>
              );
            })}
          </CardContent>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="neutral">3 · {filesScreen.name}</Badge>
              <ButtonLink
                href={ROUTES.journeyFiles}
                variant="ghost"
                size="sm"
                className="px-0 text-brand hover:bg-transparent hover:text-brand-hover"
              >
                <span>Open attachments manager</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </ButtonLink>
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              {filesScreen.title}
            </h2>
            <p className="text-sm text-muted">{filesScreen.description}</p>
          </CardHeader>

          <CardContent className="mt-5 space-y-4">
            <AttachmentManager
              attachments={draft.attachments}
              onChange={(attachments) =>
                setDraft((prev) => ({ ...prev, attachments }))
              }
            />

            <label className="flex items-start gap-3 rounded-2xl border border-border bg-surface-subtle/60 p-4 text-sm text-foreground/90 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.privacyConfirmed}
                onChange={(event) => {
                  setDraft((prev) => ({
                    ...prev,
                    privacyConfirmed: event.target.checked,
                  }));
                  setErrors((prev) => ({ ...prev, privacyConfirmed: "" }));
                }}
                className="mt-1 h-4 w-4 accent-brand"
              />
              <span>
                I confirm private identifiers have been removed and I have
                permission to share these materials in the Alumni Library.
              </span>
            </label>
            {errors.privacyConfirmed ? (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errors.privacyConfirmed}
              </p>
            ) : null}
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleSaveDraft}
            >
              Save draft
            </Button>
            <Button type="submit" variant="primary" size="md">
              <span>{editScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </form>

      <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
        <Card padding="lg">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Saved drafts
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleStartNew}
              >
                New draft
              </Button>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Your contributions ({contributions.length})
            </h2>
          </CardHeader>

          <CardContent className="mt-4 space-y-3">
            {contributions.length === 0 ? (
              <p className="text-xs leading-relaxed text-muted">
                No drafts saved yet. Save a draft or submit your story to see it
                listed here.
              </p>
            ) : (
              contributions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLoadExisting(item)}
                  className="w-full rounded-2xl border border-border bg-background p-3.5 text-left transition-colors hover:border-brand-border cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        item.status === "In review" ? "brand" : "neutral"
                      }
                    >
                      {item.status}
                    </Badge>
                    <span className="text-[11px] text-muted">{item.degree}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {item.university || "University pending"} ·{" "}
                    {item.country || "Country pending"}
                  </p>
                </button>
              ))
            )}
          </CardContent>

          <CardFooter className="flex-wrap">
            <ButtonLink href={ROUTES.myJourneys} variant="outline" size="sm">
              My contributions
            </ButtonLink>
            <ButtonLink href={ROUTES.alumni} variant="ghost" size="sm">
              Alumni Library
            </ButtonLink>
          </CardFooter>
        </Card>
      </aside>
    </div>
  );
}

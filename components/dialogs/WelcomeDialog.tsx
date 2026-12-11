"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipSelect } from "@/components/ui/ChipSelect";
import { Dialog } from "@/components/ui/Dialog";
import { FormField, TextInput } from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import {
  CONSIDERED_COUNTRIES,
  DEGREE_OPTIONS,
  FIELD_LABELS,
  SUBJECT_SUGGESTIONS,
  getScreenById,
} from "@/data/keigap";
import { WELCOME_DRAFT_STORAGE_KEY, readWelcomeDraft } from "@/lib/application";
import type { DegreeLevel, WelcomeDraft } from "@/types/keigap";

interface WelcomeFormState {
  name: string;
  location: string;
  degree: DegreeLevel;
  subject: string;
  countries: string[];
}

const DEFAULT_FORM: WelcomeFormState = {
  name: "",
  location: "",
  degree: "Master’s",
  subject: "",
  countries: ["Germany"],
};

const NEXT_STEPS = [
  "About you",
  "Academic details (75%+ verified)",
  "Written questionnaire",
  "Academic documents",
] as const;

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
 * Welcome dialog matching the Discover -> welcome screen specification.
 * Collects initial temporary account details & study plans with local draft persistence.
 */
export function WelcomeDialog({
  open,
  onClose,
  closeOnNavigate = true,
}: WelcomeDialogProps) {
  const welcomeScreen = getScreenById("welcome");

  const [savedDraft, setSavedDraft] = useState<WelcomeDraft | null>(() =>
    readWelcomeDraft()
  );
  const [form, setForm] = useState<WelcomeFormState>(() => {
    const existing = readWelcomeDraft();
    if (!existing) return DEFAULT_FORM;
    return {
      name: existing.name,
      location: existing.location ?? "",
      degree: existing.degree ?? "Master’s",
      subject: existing.subject ?? "",
      countries: Array.isArray(existing.countries) ? existing.countries : [],
    };
  });
  const [errors, setErrors] = useState<
    Partial<Record<"name" | "location" | "subject" | "countries", string>>
  >({});
  const [viewMode, setViewMode] = useState<"form" | "confirmed">("form");

  function handleCountryToggle(country: string) {
    setForm((prev) => {
      const exists = prev.countries.includes(country);
      const nextCountries = exists
        ? prev.countries.filter((item) => item !== country)
        : [...prev.countries, country];
      return { ...prev, countries: nextCountries };
    });
    setErrors((prev) => ({ ...prev, countries: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: typeof errors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please add your home city or district.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Please share your intended subject.";
    }
    if (form.countries.length === 0) {
      nextErrors.countries = "Select at least one country you are considering.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const draft: WelcomeDraft = {
      name: form.name.trim(),
      location: form.location.trim(),
      degree: form.degree,
      subject: form.subject.trim(),
      countries: form.countries,
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(
        WELCOME_DRAFT_STORAGE_KEY,
        JSON.stringify(draft)
      );
    } catch {
      // Ignore storage quota restrictions
    }

    setSavedDraft(draft);
    setViewMode("confirmed");
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      eyebrow={<Badge variant="brand">Discover · Temporary account</Badge>}
      title={welcomeScreen.title}
      description={welcomeScreen.description}
      footer={
        viewMode === "form" ? (
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button type="button" variant="ghost" size="md" onClick={onClose}>
              Browse general pages
            </Button>
            <Button
              type="submit"
              form="welcome-dialog-form"
              variant="primary"
              size="md"
            >
              <span>{welcomeScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setViewMode("form")}
            >
              Edit plans
            </Button>
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <Button type="button" variant="ghost" size="md" onClick={onClose}>
                Continue exploring
              </Button>
              <ButtonLink
                href="/application"
                variant="primary"
                size="md"
                onClick={closeOnNavigate ? onClose : undefined}
              >
                <span>Continue to About you</span>
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        )
      }
    >
      {viewMode === "form" ? (
        <form
          id="welcome-dialog-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="welcome-name"
              label={FIELD_LABELS.name}
              required
              error={errors.name}
            >
              <TextInput
                id="welcome-name"
                name="name"
                value={form.name}
                hasError={Boolean(errors.name)}
                placeholder="e.g. Amina Bhat"
                autoComplete="name"
                onChange={(event) => {
                  setForm((prev) => ({ ...prev, name: event.target.value }));
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
            </FormField>

            <FormField
              id="welcome-location"
              label={FIELD_LABELS.location}
              required
              error={errors.location}
            >
              <TextInput
                id="welcome-location"
                name="location"
                value={form.location}
                hasError={Boolean(errors.location)}
                placeholder="e.g. Srinagar, Anantnag"
                onChange={(event) => {
                  setForm((prev) => ({
                    ...prev,
                    location: event.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, location: undefined }));
                }}
              />
            </FormField>
          </div>

          <FormField id="welcome-degree" label={FIELD_LABELS.degree} required>
            <ChipSelect
              ariaLabel={FIELD_LABELS.degree}
              options={DEGREE_OPTIONS}
              value={form.degree}
              onChange={(degree) => setForm((prev) => ({ ...prev, degree }))}
            />
          </FormField>

          <FormField
            id="welcome-subject"
            label={FIELD_LABELS.subject}
            required
            hint="Type any subject or pick a common pathway below."
            error={errors.subject}
          >
            <TextInput
              id="welcome-subject"
              name="subject"
              value={form.subject}
              hasError={Boolean(errors.subject)}
              placeholder="e.g. Computer Science"
              onChange={(event) => {
                setForm((prev) => ({ ...prev, subject: event.target.value }));
                setErrors((prev) => ({ ...prev, subject: undefined }));
              }}
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SUBJECT_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, subject: suggestion }));
                    setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  className="rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs text-muted transition-colors hover:border-brand-border hover:text-brand cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </FormField>

          <FormField
            id="welcome-countries"
            label={FIELD_LABELS.countries}
            required
            hint="Select one or more destinations you want to explore."
            error={errors.countries}
          >
            <ChipSelect
              multiple
              ariaLabel={FIELD_LABELS.countries}
              options={CONSIDERED_COUNTRIES}
              value={form.countries}
              onChange={handleCountryToggle}
            />
          </FormField>

          <div className="rounded-2xl border border-brand-border bg-brand-soft/65 p-4 text-xs leading-relaxed text-foreground/85">
            <span className="font-semibold text-brand">No rush:</span>{" "}
            Temporary membership lets you save your plans as you go.
            Resources, Scholarships, Community, and member contact unlock once
            your full application is reviewed and approved.
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/70 p-4">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Temporary account &amp; plans saved
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Welcome, {savedDraft?.name}. Your initial study plan is saved in
                your browser while you explore programmes and mentors.
              </p>
            </div>
          </div>

          {savedDraft ? (
            <dl className="grid gap-3 rounded-2xl border border-border bg-background p-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">{FIELD_LABELS.location}</dt>
                <dd className="mt-0.5 text-sm font-medium text-foreground">
                  {savedDraft.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{FIELD_LABELS.degree}</dt>
                <dd className="mt-0.5 text-sm font-medium text-foreground">
                  {savedDraft.degree}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{FIELD_LABELS.subject}</dt>
                <dd className="mt-0.5 text-sm font-medium text-foreground">
                  {savedDraft.subject}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{FIELD_LABELS.countries}</dt>
                <dd className="mt-0.5 text-sm font-medium text-foreground">
                  {savedDraft.countries.join(", ")}
                </dd>
              </div>
            </dl>
          ) : null}

          <div className="rounded-2xl border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Membership application roadmap
            </p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {NEXT_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-2.5 text-xs text-foreground/85"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </Dialog>
  );
}

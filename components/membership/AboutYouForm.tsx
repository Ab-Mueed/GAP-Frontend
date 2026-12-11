"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChipSelect } from "@/components/ui/ChipSelect";
import { FormField, TextInput } from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import {
  CONSIDERED_COUNTRIES,
  DEGREE_OPTIONS,
  FIELD_LABELS,
  SUBJECT_SUGGESTIONS,
  getScreenById,
} from "@/data/keigap";
import {
  readWelcomeDraft,
  saveAboutYou,
  useApplicationDraft,
  useHasHydrated,
} from "@/lib/application";
import { useSampleSession } from "@/lib/session";
import type { AboutYouDetails, SampleAccount } from "@/types/keigap";

type FieldErrorKey = "name" | "location" | "phone" | "subject" | "countries";
type FieldErrors = Partial<Record<FieldErrorKey, string>>;

const EMPTY_DETAILS: AboutYouDetails = {
  name: "",
  location: "",
  phone: "",
  degree: "Master’s",
  subject: "",
  countries: [],
};

/**
 * Picks the best available starting values: a saved application first, then
 * the welcome dialog plans, then the signed-in sample account.
 */
function getInitialDetails(
  saved: AboutYouDetails | null,
  session: SampleAccount | null
): AboutYouDetails {
  if (saved) return saved;

  const welcome = readWelcomeDraft();
  if (welcome) {
    return {
      ...EMPTY_DETAILS,
      name: welcome.name,
      location: welcome.location ?? "",
      degree: welcome.degree ?? EMPTY_DETAILS.degree,
      subject: welcome.subject ?? "",
      countries: Array.isArray(welcome.countries) ? welcome.countries : [],
    };
  }

  if (session) {
    return { ...EMPTY_DETAILS, name: session.name, location: session.location };
  }

  return EMPTY_DETAILS;
}

function validate(details: AboutYouDetails): FieldErrors {
  const errors: FieldErrors = {};
  if (!details.name.trim()) {
    errors.name = "Please enter your full name.";
  }
  if (!details.location.trim()) {
    errors.location = "Please add your home city or district.";
  }
  const phone = details.phone.trim();
  if (phone) {
    const digitCount = phone.replace(/\D/g, "").length;
    if (!/^\+?[\d\s()-]+$/.test(phone) || digitCount < 7 || digitCount > 15) {
      errors.phone = "Enter a valid phone number, or leave this blank.";
    }
  }
  if (!details.subject.trim()) {
    errors.subject = "Please share your intended subject.";
  }
  if (details.countries.length === 0) {
    errors.countries = "Select at least one country you are considering.";
  }
  return errors;
}

function trimDetails(details: AboutYouDetails): AboutYouDetails {
  return {
    ...details,
    name: details.name.trim(),
    location: details.location.trim(),
    phone: details.phone.trim(),
    subject: details.subject.trim(),
  };
}

function formatSavedTime(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
}

/**
 * Membership step 1: About you. Waits for hydration because its initial
 * values come from localStorage.
 */
export function AboutYouForm() {
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <Card padding="lg" className="min-h-[28rem] animate-pulse">
        <div className="h-5 w-40 rounded bg-surface-subtle" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="h-11 rounded-xl bg-surface-subtle" />
          <div className="h-11 rounded-xl bg-surface-subtle" />
        </div>
      </Card>
    );
  }

  return <AboutYouFormInner />;
}

function AboutYouFormInner() {
  const aboutYouScreen = getScreenById("application");
  const nextScreen = getScreenById("academics");
  const session = useSampleSession();
  const draft = useApplicationDraft();

  const [form, setForm] = useState<AboutYouDetails>(() =>
    getInitialDetails(draft?.aboutYou ?? null, session)
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"editing" | "draft-saved" | "completed">(
    "editing"
  );

  const isStepComplete = draft?.completedSteps.includes("application") ?? false;
  const savedAt = draft?.updatedAt ? formatSavedTime(draft.updatedAt) : "";

  function updateField<K extends keyof AboutYouDetails>(
    key: K,
    value: AboutYouDetails[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "draft-saved") setStatus("editing");
  }

  function handleCountryToggle(country: string) {
    updateField(
      "countries",
      form.countries.includes(country)
        ? form.countries.filter((item) => item !== country)
        : [...form.countries, country]
    );
  }

  function handleSaveDraft() {
    const cleaned = trimDetails(form);
    // A draft keeps the step's completed state unless the data is now invalid.
    const stillValid = Object.keys(validate(cleaned)).length === 0;
    saveAboutYou(cleaned, { markComplete: isStepComplete && stillValid });
    setForm(cleaned);
    setStatus("draft-saved");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = trimDetails(form);
    const nextErrors = validate(cleaned);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`about-${firstKey}`)?.focus();
      return;
    }

    saveAboutYou(cleaned, { markComplete: true });
    setForm(cleaned);
    setStatus("completed");
  }

  if (status === "completed") {
    return (
      <Card padding="lg" className="border-brand-border">
        {/* Kept as a form so the page header's submit button still works. */}
        <form id="about-you-form" onSubmit={handleSubmit} noValidate>
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
              <CheckCircleIcon className="h-5 w-5" />
            </span>
            <div>
              <Badge variant="brand">Step 1 saved</Badge>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                Thanks, {form.name.split(" ")[0]}. Your details are saved.
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Next up is <strong>{nextScreen.name}</strong>.{" "}
                {nextScreen.description}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid gap-3 rounded-2xl border border-border bg-background p-4 sm:grid-cols-2">
            <SummaryItem label={FIELD_LABELS.name} value={form.name} />
            <SummaryItem label={FIELD_LABELS.location} value={form.location} />
            <SummaryItem
              label={FIELD_LABELS.phone}
              value={form.phone || "Not provided"}
            />
            <SummaryItem label={FIELD_LABELS.degree} value={form.degree} />
            <SummaryItem label={FIELD_LABELS.subject} value={form.subject} />
            <SummaryItem
              label={FIELD_LABELS.countries}
              value={form.countries.join(", ")}
            />
          </dl>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setStatus("editing")}
            >
              Edit details
            </Button>
            <ButtonLink href="/member-gate" variant="primary" size="md">
              <span>Back to membership overview</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </form>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <form
        id="about-you-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-7"
        aria-describedby="about-you-intro"
      >
        <fieldset className="space-y-4">
          <legend className="text-base font-semibold tracking-tight text-foreground">
            Personal details
          </legend>
          <p id="about-you-intro" className="-mt-2 text-sm text-muted">
            These create your temporary membership. Fields marked{" "}
            <span className="text-brand">*</span> are required.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="about-name"
              label={FIELD_LABELS.name}
              required
              error={errors.name}
            >
              <TextInput
                id="about-name"
                name="name"
                value={form.name}
                hasError={Boolean(errors.name)}
                aria-invalid={Boolean(errors.name)}
                placeholder="e.g. Amina Bhat"
                autoComplete="name"
                onChange={(event) => updateField("name", event.target.value)}
              />
            </FormField>

            <FormField
              id="about-location"
              label={FIELD_LABELS.location}
              required
              error={errors.location}
            >
              <TextInput
                id="about-location"
                name="location"
                value={form.location}
                hasError={Boolean(errors.location)}
                aria-invalid={Boolean(errors.location)}
                placeholder="e.g. Srinagar, Anantnag"
                autoComplete="address-level2"
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
              />
            </FormField>
          </div>

          <FormField
            id="about-phone"
            label={FIELD_LABELS.phone}
            hint="Only used by reviewers if they need to reach you about this application."
            error={errors.phone}
            className="sm:max-w-[calc(50%-0.5rem)]"
          >
            <TextInput
              id="about-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              value={form.phone}
              hasError={Boolean(errors.phone)}
              aria-invalid={Boolean(errors.phone)}
              placeholder="e.g. +91 98xxx xxxxx"
              autoComplete="tel"
              onChange={(event) => updateField("phone", event.target.value)}
            />
          </FormField>
        </fieldset>

        <div className="border-t border-border pt-6">
          <fieldset className="space-y-4">
            <legend className="text-base font-semibold tracking-tight text-foreground">
              Study plans
            </legend>

            <FormField id="about-degree" label={FIELD_LABELS.degree} required>
              <ChipSelect
                ariaLabel={FIELD_LABELS.degree}
                options={DEGREE_OPTIONS}
                value={form.degree}
                onChange={(degree) => updateField("degree", degree)}
              />
            </FormField>

            <FormField
              id="about-subject"
              label={FIELD_LABELS.subject}
              required
              hint="Type any subject or pick a common pathway below."
              error={errors.subject}
            >
              <TextInput
                id="about-subject"
                name="subject"
                value={form.subject}
                hasError={Boolean(errors.subject)}
                aria-invalid={Boolean(errors.subject)}
                placeholder="e.g. Computer Science"
                onChange={(event) => updateField("subject", event.target.value)}
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUBJECT_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => updateField("subject", suggestion)}
                    className="cursor-pointer rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs text-muted transition-colors hover:border-brand-border hover:text-brand"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </FormField>

            <FormField
              id="about-countries"
              label={FIELD_LABELS.countries}
              required
              hint="Select one or more destinations you want to explore."
              error={errors.countries}
            >
              <div id="about-countries" tabIndex={-1} className="outline-none">
                <ChipSelect
                  multiple
                  ariaLabel={FIELD_LABELS.countries}
                  options={CONSIDERED_COUNTRIES}
                  value={form.countries}
                  onChange={handleCountryToggle}
                />
              </div>
            </FormField>
          </fieldset>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted" aria-live="polite">
            {status === "draft-saved"
              ? `Draft saved${savedAt ? ` · ${savedAt}` : ""}`
              : savedAt
                ? `Last saved ${savedAt}`
                : "Not saved yet"}
          </p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleSaveDraft}
            >
              Save draft
            </Button>
            <Button type="submit" variant="primary" size="md">
              <span>{aboutYouScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

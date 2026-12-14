"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { ChipSelect } from "@/components/ui/ChipSelect";
import {
  FormField,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import {
  DEGREE_OPTIONS,
  FIELD_LABELS,
  ROUTES,
  SUBJECT_SUGGESTIONS,
} from "@/data/keigap";
import { useHasHydrated } from "@/lib/application";
import type { DegreeLevel } from "@/types/keigap";

const MENTOR_SIGNUP_STORAGE_KEY = "keigap_mentor_signup_v1";

interface MentorSignupDraft {
  name: string;
  country: string;
  university: string;
  degree: DegreeLevel;
  subject: string;
  bio: string;
  updatedAt: string;
}

const DEFAULT_DRAFT: MentorSignupDraft = {
  name: "",
  country: "",
  university: "",
  degree: "Master’s",
  subject: "",
  bio: "",
  updatedAt: "",
};

function readMentorSignup(): MentorSignupDraft {
  if (typeof window === "undefined") return DEFAULT_DRAFT;
  try {
    const raw = window.localStorage.getItem(MENTOR_SIGNUP_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<MentorSignupDraft>;
    return {
      name: parsed.name ?? "",
      country: parsed.country ?? "",
      university: parsed.university ?? "",
      degree: parsed.degree ?? "Master’s",
      subject: parsed.subject ?? "",
      bio: parsed.bio ?? "",
      updatedAt: parsed.updatedAt ?? "",
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

/**
 * Mentor volunteer profile creation form (/mentors/apply).
 * Reuses FormField, TextInput, TextareaInput, ChipSelect, and Card.
 */
export function MentorApplyForm() {
  const hydrated = useHasHydrated();

  return <MentorApplyFormBody key={hydrated ? "client" : "ssr"} hydrated={hydrated} />;
}

function MentorApplyFormBody({ hydrated }: { hydrated: boolean }) {
  const [form, setForm] = useState<MentorSignupDraft>(() =>
    hydrated ? readMentorSignup() : DEFAULT_DRAFT
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!form.country.trim()) nextErrors.country = "Enter your study country.";
    if (!form.university.trim())
      nextErrors.university = "Enter your university name.";
    if (!form.subject.trim())
      nextErrors.subject = "Enter your subject or field.";
    if (form.bio.trim().length < 20) {
      nextErrors.bio =
        "Share a short introduction (at least 20 characters) about how you can help.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const saved: MentorSignupDraft = {
      ...form,
      name: form.name.trim(),
      country: form.country.trim(),
      university: form.university.trim(),
      subject: form.subject.trim(),
      bio: form.bio.trim(),
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(
        MENTOR_SIGNUP_STORAGE_KEY,
        JSON.stringify(saved)
      );
    } catch {
      // Ignore storage quota restrictions
    }

    setForm(saved);
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card padding="lg" className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <CheckCircleIcon className="h-5 w-5 text-brand" />
            <Badge variant="brand">Pending review</Badge>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground">
            Thank you for offering to mentor, {form.name}.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Your mentor profile has been saved in your browser for review. Once
            approved, permanent members will be able to discover your profile in
            the protected mentor directory.
          </p>
        </CardHeader>

        <CardContent>
          <dl className="grid gap-4 rounded-xl border border-border bg-surface-subtle/50 p-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">{FIELD_LABELS.university}</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {form.university}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{FIELD_LABELS.country}</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {form.country}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{FIELD_LABELS.degree}</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {form.degree}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{FIELD_LABELS.subject}</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {form.subject}
              </dd>
            </div>
          </dl>
        </CardContent>

        <CardFooter>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setSubmitted(false)}
          >
            Edit profile
          </Button>
          <ButtonLink href={ROUTES.home} variant="primary" size="md">
            <span>Back to Explore</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card padding="lg" className="max-w-2xl">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="mentor-apply-name"
            label={FIELD_LABELS.name}
            required
            error={errors.name}
          >
            <TextInput
              id="mentor-apply-name"
              value={form.name}
              hasError={Boolean(errors.name)}
              placeholder="e.g. Qazi Zaid"
              onChange={(event) => {
                setForm((prev) => ({ ...prev, name: event.target.value }));
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
            />
          </FormField>

          <FormField
            id="mentor-apply-country"
            label={FIELD_LABELS.country}
            required
            error={errors.country}
          >
            <TextInput
              id="mentor-apply-country"
              value={form.country}
              hasError={Boolean(errors.country)}
              placeholder="e.g. Australia, Germany"
              onChange={(event) => {
                setForm((prev) => ({ ...prev, country: event.target.value }));
                setErrors((prev) => ({ ...prev, country: "" }));
              }}
            />
          </FormField>
        </div>

        <FormField
          id="mentor-apply-university"
          label={FIELD_LABELS.university}
          required
          error={errors.university}
        >
          <TextInput
            id="mentor-apply-university"
            value={form.university}
            hasError={Boolean(errors.university)}
            placeholder="e.g. University of Melbourne"
            onChange={(event) => {
              setForm((prev) => ({ ...prev, university: event.target.value }));
              setErrors((prev) => ({ ...prev, university: "" }));
            }}
          />
        </FormField>

        <FormField id="mentor-apply-degree" label={FIELD_LABELS.degree} required>
          <ChipSelect
            ariaLabel={FIELD_LABELS.degree}
            options={DEGREE_OPTIONS}
            value={form.degree}
            onChange={(degree) => setForm((prev) => ({ ...prev, degree }))}
          />
        </FormField>

        <FormField
          id="mentor-apply-subject"
          label={FIELD_LABELS.subject}
          required
          error={errors.subject}
        >
          <TextInput
            id="mentor-apply-subject"
            value={form.subject}
            hasError={Boolean(errors.subject)}
            placeholder="e.g. Computer Science"
            onChange={(event) => {
              setForm((prev) => ({ ...prev, subject: event.target.value }));
              setErrors((prev) => ({ ...prev, subject: "" }));
            }}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SUBJECT_SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setForm((prev) => ({ ...prev, subject: item }));
                  setErrors((prev) => ({ ...prev, subject: "" }));
                }}
                className="rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs text-muted transition-colors hover:border-brand-border hover:text-brand cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </FormField>

        <FormField
          id="mentor-apply-bio"
          label={FIELD_LABELS.bio}
          required
          hint="Self-reported profiles are reviewed before appearing to permanent members."
          error={errors.bio}
        >
          <TextareaInput
            id="mentor-apply-bio"
            rows={4}
            value={form.bio}
            hasError={Boolean(errors.bio)}
            placeholder="Share your study path and what topics you are happy to help applicants with..."
            onChange={(event) => {
              setForm((prev) => ({ ...prev, bio: event.target.value }));
              setErrors((prev) => ({ ...prev, bio: "" }));
            }}
          />
        </FormField>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <ButtonLink href={ROUTES.mentors.public} variant="ghost" size="md">
            Back
          </ButtonLink>
          <Button type="submit" variant="primary" size="md">
            <span>Submit mentor profile</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </Card>
  );
}

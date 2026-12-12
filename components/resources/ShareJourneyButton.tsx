"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipSelect } from "@/components/ui/ChipSelect";
import { Dialog } from "@/components/ui/Dialog";
import {
  FormField,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import {
  DEGREE_OPTIONS,
  FIELD_LABELS,
  JOURNEY_SECTIONS,
  SAMPLE_ACCOUNTS,
  getScreenById,
} from "@/data/keigap";
import { saveSession, useSampleSession } from "@/lib/session";
import type { DegreeLevel } from "@/types/keigap";

const DRAFT_STORAGE_KEY = "keigap_journey_draft_v1";

interface JourneyDraft {
  title: string;
  university: string;
  country: string;
  degree: DegreeLevel;
  background: string;
  lessons: string;
}

const DEFAULT_DRAFT: JourneyDraft = {
  title: "",
  university: "",
  country: "",
  degree: "Master’s",
  background: "",
  lessons: "",
};

function readJourneyDraft(): JourneyDraft {
  if (typeof window === "undefined") return DEFAULT_DRAFT;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<JourneyDraft>;
    return {
      title: parsed.title ?? "",
      university: parsed.university ?? "",
      country: parsed.country ?? "",
      degree: parsed.degree ?? "Master’s",
      background: parsed.background ?? "",
      lessons: parsed.lessons ?? "",
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

/**
 * Interactive "Share your journey" contribution trigger for /alumni.
 * Permanent members can draft an Alumni Library entry; non-members see the gate prompt.
 */
export function ShareJourneyButton() {
  const alumniScreen = getScreenById("alumni");
  const editScreen = getScreenById("journey-edit");
  const gateScreen = getScreenById("member-gate");
  const session = useSampleSession();

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<JourneyDraft>(DEFAULT_DRAFT);
  const [errors, setErrors] = useState<
    Partial<Record<"title" | "university" | "country" | "lessons", string>>
  >({});
  const [saved, setSaved] = useState(false);

  const isPermanentMember = session?.tier === "Permanent member";
  const permanentSampleAccount =
    SAMPLE_ACCOUNTS.find((account) => account.tier === "Permanent member") ??
    SAMPLE_ACCOUNTS[0];

  function handleOpen() {
    setDraft(readJourneyDraft());
    setErrors({});
    setSaved(false);
    setOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!draft.title.trim()) nextErrors.title = "Add a short journey title.";
    if (!draft.university.trim())
      nextErrors.university = "Add the university name.";
    if (!draft.country.trim()) nextErrors.country = "Add the country.";
    if (!draft.lessons.trim())
      nextErrors.lessons = "Share at least one key lesson.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota restrictions
    }
    setSaved(true);
  }

  return (
    <>
      <Button type="button" variant="primary" size="md" onClick={handleOpen}>
        <span>{alumniScreen.cta}</span>
        <ArrowRightIcon className="h-4 w-4" />
      </Button>

      {open ? (
        <Dialog
          open
          onClose={() => setOpen(false)}
          size="lg"
          eyebrow={
            <Badge variant={isPermanentMember ? "brand" : "neutral"}>
              {isPermanentMember ? (
                <span>{editScreen.group} · {editScreen.name}</span>
              ) : (
                <>
                  <LockIcon className="h-3 w-3 text-brand" />
                  <span>{gateScreen.name}</span>
                </>
              )}
            </Badge>
          }
          title={isPermanentMember ? editScreen.title : gateScreen.title}
          description={
            isPermanentMember ? editScreen.description : gateScreen.description
          }
          footer={
            isPermanentMember ? (
              saved ? (
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => setSaved(false)}
                  >
                    Edit draft
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => setOpen(false)}
                  >
                    Done
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    form="share-journey-form"
                    variant="primary"
                    size="md"
                  >
                    <span>{editScreen.cta}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                </div>
              )
            ) : (
              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => saveSession(permanentSampleAccount)}
                >
                  Preview as sample member
                </Button>
                <WelcomeTriggerButton
                  variant="primary"
                  size="md"
                  onBeforeOpen={() => setOpen(false)}
                >
                  <span>{gateScreen.cta}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </WelcomeTriggerButton>
              </div>
            )
          }
        >
          {isPermanentMember ? (
            saved ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/70 p-4">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Journey draft saved for review preview
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Your contribution draft is stored locally in your browser.
                      Submitted alumni stories are checked for personal
                      information and sharing rights before publication.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-background p-4">
                  <Badge variant="brand">{draft.degree}</Badge>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {draft.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {draft.university} · {draft.country}
                  </p>
                  <p className="mt-3 text-sm text-foreground/85">
                    {draft.lessons}
                  </p>
                </div>
              </div>
            ) : (
              <form
                id="share-journey-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <FormField
                  id="journey-title"
                  label="Journey title"
                  required
                  error={errors.title}
                >
                  <TextInput
                    id="journey-title"
                    value={draft.title}
                    hasError={Boolean(errors.title)}
                    placeholder="e.g. A master’s journey in Germany"
                    onChange={(event) => {
                      setDraft((prev) => ({
                        ...prev,
                        title: event.target.value,
                      }));
                      setErrors((prev) => ({ ...prev, title: undefined }));
                    }}
                  />
                </FormField>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="journey-university"
                    label={FIELD_LABELS.university}
                    required
                    error={errors.university}
                  >
                    <TextInput
                      id="journey-university"
                      value={draft.university}
                      hasError={Boolean(errors.university)}
                      placeholder="e.g. Technical University of Munich"
                      onChange={(event) => {
                        setDraft((prev) => ({
                          ...prev,
                          university: event.target.value,
                        }));
                        setErrors((prev) => ({
                          ...prev,
                          university: undefined,
                        }));
                      }}
                    />
                  </FormField>

                  <FormField
                    id="journey-country"
                    label={FIELD_LABELS.country}
                    required
                    error={errors.country}
                  >
                    <TextInput
                      id="journey-country"
                      value={draft.country}
                      hasError={Boolean(errors.country)}
                      placeholder="e.g. Germany"
                      onChange={(event) => {
                        setDraft((prev) => ({
                          ...prev,
                          country: event.target.value,
                        }));
                        setErrors((prev) => ({ ...prev, country: undefined }));
                      }}
                    />
                  </FormField>
                </div>

                <FormField
                  id="journey-degree"
                  label={FIELD_LABELS.degree}
                  required
                >
                  <ChipSelect
                    ariaLabel={FIELD_LABELS.degree}
                    options={DEGREE_OPTIONS}
                    value={draft.degree}
                    onChange={(degree) =>
                      setDraft((prev) => ({ ...prev, degree }))
                    }
                  />
                </FormField>

                <FormField
                  id="journey-background"
                  label={JOURNEY_SECTIONS.background}
                >
                  <TextareaInput
                    id="journey-background"
                    rows={3}
                    value={draft.background}
                    placeholder="Briefly describe your academic starting point..."
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        background: event.target.value,
                      }))
                    }
                  />
                </FormField>

                <FormField
                  id="journey-lessons"
                  label={JOURNEY_SECTIONS.lessons}
                  required
                  error={errors.lessons}
                >
                  <TextareaInput
                    id="journey-lessons"
                    rows={3}
                    value={draft.lessons}
                    hasError={Boolean(errors.lessons)}
                    placeholder="What helped most or what would you do differently?"
                    onChange={(event) => {
                      setDraft((prev) => ({
                        ...prev,
                        lessons: event.target.value,
                      }));
                      setErrors((prev) => ({ ...prev, lessons: undefined }));
                    }}
                  />
                </FormField>
              </form>
            )
          ) : (
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Contributing to the Alumni Library unlocks after membership
                approval so shared experiences remain helpful and verified.
              </p>
              <ButtonLink href="/member-gate" variant="outline" size="sm">
                Learn how permanent membership works
              </ButtonLink>
            </div>
          )}
        </Dialog>
      ) : null}
    </>
  );
}

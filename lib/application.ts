"use client";

import { useSyncExternalStore } from "react";
import { APPLICATION_STEP_HREFS, APPLICATION_STEP_IDS } from "@/data/keigap";
import { upsertSubmittedApplicationToAdmin } from "@/lib/admin";
import type {
  AboutYouDetails,
  AcademicDetails,
  ApplicationDocumentItem,
  ApplicationDraft,
  ApplicationReviewState,
  ApplicationStepId,
  MembershipTier,
  WelcomeDraft,
  WrittenInterviewDetails,
} from "@/types/keigap";

const APPLICATION_STORAGE_KEY = "keigap_application_v1";
const APPLICATION_EVENT = "keigap:application-change";
/** Plans saved by the welcome dialog; also used to prefill About you. */
export const WELCOME_DRAFT_STORAGE_KEY = "keigap_welcome_draft_v1";

let cachedRaw: string | null | undefined;
let cachedDraft: ApplicationDraft | null = null;

function readApplicationDraft(): ApplicationDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(APPLICATION_STORAGE_KEY);
    if (raw === cachedRaw) return cachedDraft;
    cachedRaw = raw;
    if (!raw) {
      cachedDraft = null;
      return null;
    }
    const parsed = JSON.parse(raw) as ApplicationDraft;
    cachedDraft =
      parsed && Array.isArray(parsed.completedSteps) ? parsed : null;
    return cachedDraft;
  } catch {
    return null;
  }
}

function subscribeApplication(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === APPLICATION_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(APPLICATION_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(APPLICATION_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): ApplicationDraft | null {
  return null;
}

function writeApplicationDraft(draft: ApplicationDraft): void {
  try {
    const serialized = JSON.stringify(draft);
    window.localStorage.setItem(APPLICATION_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedDraft = draft;
    window.dispatchEvent(new Event(APPLICATION_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

function saveStepPatch(
  stepId: ApplicationStepId,
  patch: Partial<ApplicationDraft>,
  markComplete: boolean
): ApplicationDraft | null {
  if (typeof window === "undefined") return null;
  const current = readApplicationDraft();
  const completed = new Set<ApplicationStepId>(current?.completedSteps ?? []);
  if (markComplete) {
    completed.add(stepId);
  } else {
    completed.delete(stepId);
  }
  const next: ApplicationDraft = {
    aboutYou: current?.aboutYou ?? null,
    academics: current?.academics ?? null,
    interview: current?.interview ?? null,
    documents: current?.documents ?? null,
    declarationAccepted: current?.declarationAccepted,
    submittedAt: current?.submittedAt,
    ...patch,
    completedSteps: Array.from(completed),
    updatedAt: new Date().toISOString(),
  };
  writeApplicationDraft(next);
  return next;
}

/**
 * Saves the About you details. When `markComplete` is true the step is
 * recorded as completed; otherwise it is kept as a draft.
 */
export function saveAboutYou(
  details: AboutYouDetails,
  { markComplete }: { markComplete: boolean }
): ApplicationDraft | null {
  return saveStepPatch("application", { aboutYou: details }, markComplete);
}

/**
 * Saves Step 2 (Academic details) and marks `academics` complete when valid.
 */
export function saveAcademics(
  details: AcademicDetails,
  { markComplete }: { markComplete: boolean }
): ApplicationDraft | null {
  return saveStepPatch("academics", { academics: details }, markComplete);
}

/**
 * Saves Step 3 (Written questionnaire) and marks `interview` complete when valid.
 */
export function saveInterview(
  details: WrittenInterviewDetails,
  { markComplete }: { markComplete: boolean }
): ApplicationDraft | null {
  return saveStepPatch("interview", { interview: details }, markComplete);
}

/**
 * Saves Step 4 (Supporting documents) and marks `documents` complete when ready.
 */
export function saveDocuments(
  documents: ApplicationDocumentItem[],
  { markComplete }: { markComplete: boolean }
): ApplicationDraft | null {
  return saveStepPatch("documents", { documents }, markComplete);
}

/**
 * Marks Step 5 (`submit`) complete and registers the applicant in /admin's queue.
 */
export function submitMembershipApplication(
  accountEmail?: string
): ApplicationDraft | null {
  if (typeof window === "undefined") return null;
  const nowIso = new Date().toISOString();
  const next = saveStepPatch(
    "submit",
    { declarationAccepted: true, submittedAt: nowIso },
    true
  );

  if (next?.aboutYou) {
    const percentNum = Number.parseFloat(
      next.academics?.equivalentPercent ?? "0"
    );
    upsertSubmittedApplicationToAdmin({
      id: "app-local-applicant",
      name: next.aboutYou.name,
      location: next.aboutYou.location,
      email: accountEmail || "applicant@keigap.org",
      submittedLabel: "Submitted just now",
      degree: next.aboutYou.degree,
      subject: next.aboutYou.subject,
      countries: next.aboutYou.countries,
      qualification: next.academics?.qualification ?? "Not provided",
      institution: next.academics?.institution ?? "Not provided",
      score: next.academics?.score ?? "—",
      scale: next.academics?.scale ?? "Percentage",
      equivalentPercent: Number.isFinite(percentNum) ? percentNum : 0,
      conversionBasis:
        next.academics?.conversionBasis ?? "Applicant self-reported basis",
      answers: [
        {
          prompt: "Why are you considering these programmes and countries?",
          answer: next.interview?.motivation ?? "",
        },
        {
          prompt: "How did you build your shortlist so far?",
          answer: next.interview?.shortlistApproach ?? "",
        },
        {
          prompt: "What are your next preparation milestones?",
          answer: next.interview?.timelinePlan ?? "",
        },
      ].filter((a) => a.answer.trim().length > 0),
      documents: (next.documents ?? []).map((doc) => ({
        name: `${doc.kind} — ${doc.fileName}`,
        verified: doc.fileName.trim().length > 0,
      })),
      status: "pending",
      reviewerNote: "",
    });
  }

  return next;
}

/**
 * Starts a new application attempt prefilled with earlier About you details.
 * No step is marked complete, so the applicant reviews everything again.
 */
export function startReapplication(aboutYou: AboutYouDetails): void {
  if (typeof window === "undefined") return;
  writeApplicationDraft({
    aboutYou,
    completedSteps: [],
    updatedAt: new Date().toISOString(),
  });
}

export function clearApplicationDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(APPLICATION_STORAGE_KEY);
    cachedRaw = null;
    cachedDraft = null;
    window.dispatchEvent(new Event(APPLICATION_EVENT));
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Reads the plans saved by the welcome dialog, if any. Client-only.
 */
export function readWelcomeDraft(): WelcomeDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WELCOME_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WelcomeDraft;
    return parsed && typeof parsed.name === "string" ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Hydration-safe reactive hook returning the saved application draft or null.
 */
export function useApplicationDraft(): ApplicationDraft | null {
  return useSyncExternalStore(
    subscribeApplication,
    readApplicationDraft,
    getServerSnapshot
  );
}

const noopSubscribe = () => () => {};

/**
 * Returns false during SSR and the hydration pass, true afterwards. Use it to
 * delay rendering anything initialised from localStorage.
 */
export function useHasHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

/**
 * Where "Continue application" should go: the first unfinished step that has
 * a page, otherwise the first step.
 */
export function getContinueHref(
  completedSteps: readonly ApplicationStepId[]
): string {
  const nextStep = APPLICATION_STEP_IDS.find(
    (id) => !completedSteps.includes(id) && APPLICATION_STEP_HREFS[id]
  );
  return (
    (nextStep && APPLICATION_STEP_HREFS[nextStep]) ??
    APPLICATION_STEP_HREFS.application ??
    "/membership/application"
  );
}

/**
 * Derives where the visitor is in the review process. An approved sample
 * member is always approved; otherwise a completed submit step means the
 * application is under review.
 */
export function getReviewState(
  draft: ApplicationDraft | null,
  tier: MembershipTier | undefined
): ApplicationReviewState {
  if (tier === "Permanent member" || tier === "Administrator") {
    return "approved";
  }
  if (!draft || (!draft.aboutYou && draft.completedSteps.length === 0)) {
    return "not-started";
  }
  if (draft.completedSteps.includes("submit")) return "under-review";
  return "draft";
}

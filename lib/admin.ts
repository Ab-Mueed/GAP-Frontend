"use client";

import { useSyncExternalStore } from "react";
import {
  ADMIN_INITIAL_ACCESS_LIST,
  ADMIN_SAMPLE_ALUMNI_SUBMISSIONS,
  ADMIN_SAMPLE_APPLICATIONS,
  ADMIN_SAMPLE_MENTOR_SUBMISSIONS,
} from "@/data/keigap";
import type {
  AdminAccessMember,
  AdminAlumniStatus,
  AdminAlumniSubmission,
  AdminApplicationItem,
  AdminApplicationStatus,
  AdminMentorStatus,
  AdminMentorSubmission,
  AdminRole,
} from "@/types/keigap";

const ADMIN_STORAGE_KEY = "keigap_admin_state_v1";
const ADMIN_EVENT = "keigap:admin-change";
const MENTOR_SIGNUP_STORAGE_KEY = "keigap_mentor_signup_v1";

export interface AdminState {
  applications: AdminApplicationItem[];
  alumni: AdminAlumniSubmission[];
  mentors: AdminMentorSubmission[];
  accessList: AdminAccessMember[];
}

const DEFAULT_STATE: AdminState = {
  applications: [...ADMIN_SAMPLE_APPLICATIONS],
  alumni: [...ADMIN_SAMPLE_ALUMNI_SUBMISSIONS],
  mentors: [...ADMIN_SAMPLE_MENTOR_SUBMISSIONS],
  accessList: [...ADMIN_INITIAL_ACCESS_LIST],
};

let cachedKey: string | null | undefined;
let cachedState: AdminState = DEFAULT_STATE;

function readSubmittedMentorDraft(): AdminMentorSubmission | null {
  try {
    const raw = window.localStorage.getItem(MENTOR_SIGNUP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminMentorSubmission> & {
      updatedAt?: string;
    };
    if (!parsed.name || !parsed.university) return null;
    return {
      id: "mentor-sub-local",
      name: parsed.name,
      country: parsed.country ?? "Unknown",
      university: parsed.university,
      degree: parsed.degree ?? "Master’s",
      subject: parsed.subject ?? "",
      bio: parsed.bio ?? "",
      submittedLabel: "Submitted in this browser",
      status: "pending",
      reviewerNote: "",
    };
  } catch {
    return null;
  }
}

function readAdminState(): AdminState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const rawAdmin = window.localStorage.getItem(ADMIN_STORAGE_KEY);
    const rawMentor = window.localStorage.getItem(MENTOR_SIGNUP_STORAGE_KEY);
    const compositeKey = `${rawAdmin ?? ""}::${rawMentor ?? ""}`;
    if (compositeKey === cachedKey) return cachedState;
    cachedKey = compositeKey;

    const base: AdminState = rawAdmin
      ? (() => {
          const parsed = JSON.parse(rawAdmin) as Partial<AdminState>;
          return {
            applications: Array.isArray(parsed.applications)
              ? parsed.applications
              : [...ADMIN_SAMPLE_APPLICATIONS],
            alumni: Array.isArray(parsed.alumni)
              ? parsed.alumni
              : [...ADMIN_SAMPLE_ALUMNI_SUBMISSIONS],
            mentors: Array.isArray(parsed.mentors)
              ? parsed.mentors
              : [...ADMIN_SAMPLE_MENTOR_SUBMISSIONS],
            accessList: Array.isArray(parsed.accessList)
              ? parsed.accessList
              : [...ADMIN_INITIAL_ACCESS_LIST],
          };
        })()
      : {
          applications: [...ADMIN_SAMPLE_APPLICATIONS],
          alumni: [...ADMIN_SAMPLE_ALUMNI_SUBMISSIONS],
          mentors: [...ADMIN_SAMPLE_MENTOR_SUBMISSIONS],
          accessList: [...ADMIN_INITIAL_ACCESS_LIST],
        };

    const localMentor = readSubmittedMentorDraft();
    if (
      localMentor &&
      !base.mentors.some((item) => item.id === localMentor.id)
    ) {
      base.mentors = [localMentor, ...base.mentors];
    }

    cachedState = base;
    return cachedState;
  } catch {
    return DEFAULT_STATE;
  }
}

function writeAdminState(next: AdminState): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(ADMIN_STORAGE_KEY, serialized);
    const rawMentor = window.localStorage.getItem(MENTOR_SIGNUP_STORAGE_KEY);
    cachedKey = `${serialized}::${rawMentor ?? ""}`;
    cachedState = next;
    window.dispatchEvent(new Event(ADMIN_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeAdmin(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === ADMIN_STORAGE_KEY ||
      event.key === MENTOR_SIGNUP_STORAGE_KEY
    ) {
      callback();
    }
  };
  window.addEventListener(ADMIN_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(ADMIN_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): AdminState {
  return DEFAULT_STATE;
}

/**
 * Hydration-safe hook returning all Administration queues & access list.
 */
export function useAdminState(): AdminState {
  return useSyncExternalStore(
    subscribeAdmin,
    readAdminState,
    getServerSnapshot
  );
}

export function updateApplicationDecision(
  id: string,
  status: AdminApplicationStatus,
  reviewerNote: string
): void {
  const current = readAdminState();
  writeAdminState({
    ...current,
    applications: current.applications.map((item) =>
      item.id === id
        ? {
            ...item,
            status,
            reviewerNote: reviewerNote.trim(),
            submittedLabel:
              status === "approved"
                ? "Approved by reviewer"
                : status === "revision"
                  ? "Revision requested"
                  : item.submittedLabel,
          }
        : item
    ),
  });
}

export function updateAlumniDecision(
  id: string,
  status: AdminAlumniStatus,
  reviewerNote: string,
  checks?: AdminAlumniSubmission["checks"]
): void {
  const current = readAdminState();
  writeAdminState({
    ...current,
    alumni: current.alumni.map((item) =>
      item.id === id
        ? {
            ...item,
            status,
            reviewerNote: reviewerNote.trim(),
            checks: checks ?? item.checks,
          }
        : item
    ),
  });
}

export function updateMentorDecision(
  id: string,
  status: AdminMentorStatus,
  reviewerNote: string
): void {
  const current = readAdminState();
  writeAdminState({
    ...current,
    mentors: current.mentors.map((item) =>
      item.id === id
        ? { ...item, status, reviewerNote: reviewerNote.trim() }
        : item
    ),
  });
}

export function addAdminAccessMember(
  name: string,
  email: string,
  role: AdminRole
): void {
  const current = readAdminState();
  const nextMember: AdminAccessMember = {
    id: `admin-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    role,
    addedLabel: "Added just now",
  };
  writeAdminState({
    ...current,
    accessList: [...current.accessList, nextMember],
  });
}

export function removeAdminAccessMember(id: string): void {
  const current = readAdminState();
  writeAdminState({
    ...current,
    accessList: current.accessList.filter(
      (member) => member.id !== id || member.role === "Owner"
    ),
  });
}

/**
 * Adds or updates a submitted student application inside the /admin queue
 * when the applicant completes Step 5 (/submit).
 */
export function upsertSubmittedApplicationToAdmin(
  item: AdminApplicationItem
): void {
  const current = readAdminState();
  const exists = current.applications.some((entry) => entry.id === item.id);
  writeAdminState({
    ...current,
    applications: exists
      ? current.applications.map((entry) =>
          entry.id === item.id ? item : entry
        )
      : [item, ...current.applications],
  });
}

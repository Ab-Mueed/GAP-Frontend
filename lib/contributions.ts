"use client";

import { useSyncExternalStore } from "react";
import type { DegreeLevel, JourneySectionKey } from "@/types/keigap";

export type ContributionStatus = "Draft" | "In review";

export interface ContributionAttachment {
  id: string;
  name: string;
  category: "Redacted CV" | "Statement of purpose" | "Reusable template";
  note: string;
}

export interface JourneyContribution {
  id: string;
  title: string;
  university: string;
  country: string;
  degree: DegreeLevel;
  subject: string;
  intake: string;
  sections: Record<JourneySectionKey, string>;
  attachments: ContributionAttachment[];
  privacyConfirmed: boolean;
  status: ContributionStatus;
  reviewerFeedback?: string;
  updatedAt: string;
}

const ACTIVE_DRAFT_KEY = "keigap_active_contribution_id";

const STORAGE_KEY = "keigap_contributions_v1";
const CHANGE_EVENT = "keigap:contributions-change";
const EMPTY_LIST: readonly JourneyContribution[] = [];

let cachedRaw: string | null | undefined;
let cachedItems: readonly JourneyContribution[] = EMPTY_LIST;

function readContributions(): readonly JourneyContribution[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_LIST;
      return EMPTY_LIST;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedItems = Array.isArray(parsed)
      ? (parsed as JourneyContribution[])
      : EMPTY_LIST;
    return cachedItems;
  } catch {
    return EMPTY_LIST;
  }
}

function subscribeContributions(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): readonly JourneyContribution[] {
  return EMPTY_LIST;
}

function writeContributions(next: readonly JourneyContribution[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedItems = next;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function saveContribution(entry: JourneyContribution): void {
  const current = readContributions();
  const exists = current.some((item) => item.id === entry.id);
  const next = exists
    ? current.map((item) => (item.id === entry.id ? entry : item))
    : [entry, ...current];
  writeContributions(next);
}

export function deleteContribution(id: string): void {
  const current = readContributions();
  writeContributions(current.filter((item) => item.id !== id));
}

export function setActiveContributionId(id: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(ACTIVE_DRAFT_KEY, id);
  } catch {
    // Ignore storage restrictions
  }
}

export function consumeActiveContribution(): JourneyContribution | null {
  if (typeof window === "undefined") return null;
  try {
    const id = window.sessionStorage.getItem(ACTIVE_DRAFT_KEY);
    if (!id) return null;
    window.sessionStorage.removeItem(ACTIVE_DRAFT_KEY);
    return readContributions().find((item) => item.id === id) ?? null;
  } catch {
    return null;
  }
}

export function createEmptySections(): Record<JourneySectionKey, string> {
  return {
    background: "",
    shortlist: "",
    timeline: "",
    application: "",
    funding: "",
    costs: "",
    arrival: "",
    lessons: "",
  };
}

export const ATTACHMENT_CATEGORIES: readonly ContributionAttachment["category"][] =
  ["Redacted CV", "Statement of purpose", "Reusable template"];

const ATTACHMENTS_STORAGE_KEY = "keigap_attachments_v1";
const ATTACHMENTS_EVENT = "keigap:attachments-change";
const EMPTY_ATTACHMENTS: readonly ContributionAttachment[] = [];

let cachedAttRaw: string | null | undefined;
let cachedAttItems: readonly ContributionAttachment[] = EMPTY_ATTACHMENTS;

function readAttachments(): readonly ContributionAttachment[] {
  if (typeof window === "undefined") return EMPTY_ATTACHMENTS;
  try {
    const raw = window.localStorage.getItem(ATTACHMENTS_STORAGE_KEY);
    if (raw === cachedAttRaw) return cachedAttItems;
    cachedAttRaw = raw;
    if (!raw) {
      cachedAttItems = EMPTY_ATTACHMENTS;
      return EMPTY_ATTACHMENTS;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedAttItems = Array.isArray(parsed)
      ? (parsed as ContributionAttachment[])
      : EMPTY_ATTACHMENTS;
    return cachedAttItems;
  } catch {
    return EMPTY_ATTACHMENTS;
  }
}

function subscribeAttachments(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === ATTACHMENTS_STORAGE_KEY) callback();
  };
  window.addEventListener(ATTACHMENTS_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(ATTACHMENTS_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getAttachmentsServerSnapshot(): readonly ContributionAttachment[] {
  return EMPTY_ATTACHMENTS;
}

export function saveSharedAttachments(
  next: readonly ContributionAttachment[]
): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(ATTACHMENTS_STORAGE_KEY, serialized);
    cachedAttRaw = serialized;
    cachedAttItems = next;
    window.dispatchEvent(new Event(ATTACHMENTS_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

/**
 * Hydration-safe reactive hook returning standalone reusable alumni attachments.
 */
export function useSharedAttachments(): readonly ContributionAttachment[] {
  return useSyncExternalStore(
    subscribeAttachments,
    readAttachments,
    getAttachmentsServerSnapshot
  );
}

/**
 * Hydration-safe reactive hook returning user-authored journey contributions.
 */
export function useContributions(): readonly JourneyContribution[] {
  return useSyncExternalStore(
    subscribeContributions,
    readContributions,
    getServerSnapshot
  );
}

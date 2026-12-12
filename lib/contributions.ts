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
  updatedAt: string;
}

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

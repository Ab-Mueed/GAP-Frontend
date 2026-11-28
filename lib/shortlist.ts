"use client";

import { useSyncExternalStore } from "react";

const SHORTLIST_STORAGE_KEY = "keigap_shortlist_v1";
const SHORTLIST_EVENT = "keigap:shortlist-change";
const EMPTY_LIST: readonly string[] = [];

let cachedRaw: string | null | undefined;
let cachedIds: readonly string[] = EMPTY_LIST;

function readShortlist(): readonly string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    if (!raw) {
      cachedIds = EMPTY_LIST;
      return EMPTY_LIST;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedIds = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_LIST;
    return cachedIds;
  } catch {
    return EMPTY_LIST;
  }
}

function subscribeShortlist(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === SHORTLIST_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(SHORTLIST_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(SHORTLIST_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): readonly string[] {
  return EMPTY_LIST;
}

export function toggleShortlistProgram(programId: string): void {
  if (typeof window === "undefined") return;
  const current = readShortlist();
  const exists = current.includes(programId);
  const next = exists
    ? current.filter((id) => id !== programId)
    : [...current, programId];

  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedIds = next;
    window.dispatchEvent(new Event(SHORTLIST_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function clearShortlist(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SHORTLIST_STORAGE_KEY);
    cachedRaw = null;
    cachedIds = EMPTY_LIST;
    window.dispatchEvent(new Event(SHORTLIST_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

/**
 * Hydration-safe reactive hook returning shortlisted programme IDs.
 */
export function useShortlistedProgramIds(): readonly string[] {
  return useSyncExternalStore(
    subscribeShortlist,
    readShortlist,
    getServerSnapshot
  );
}

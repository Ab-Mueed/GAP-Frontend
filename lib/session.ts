"use client";

import { useSyncExternalStore } from "react";
import type { SampleAccount } from "@/types/keigap";

const SESSION_STORAGE_KEY = "keigap_session_v1";
const SESSION_EVENT = "keigap:session-change";

let cachedRaw: string | null | undefined;
let cachedParsed: SampleAccount | null = null;

function readSession(): SampleAccount | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as SampleAccount;
    cachedParsed = parsed && typeof parsed.email === "string" ? parsed : null;
    return cachedParsed;
  } catch {
    return null;
  }
}

function subscribeSession(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === SESSION_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(SESSION_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(SESSION_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): SampleAccount | null {
  return null;
}

export function saveSession(account: SampleAccount): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(account);
    window.localStorage.setItem(SESSION_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = account;
    window.dispatchEvent(new Event(SESSION_EVENT));
  } catch {
    // Ignore storage restrictions
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    cachedRaw = null;
    cachedParsed = null;
    window.dispatchEvent(new Event(SESSION_EVENT));
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Hydration-safe reactive hook returning the active sample session or null.
 */
export function useSampleSession(): SampleAccount | null {
  return useSyncExternalStore(subscribeSession, readSession, getServerSnapshot);
}

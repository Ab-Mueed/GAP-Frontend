"use client";

import { useSyncExternalStore } from "react";
import { SAMPLE_COMMUNITY_THREADS } from "@/data/keigap";
import type { CommunityReply, CommunityThread } from "@/types/keigap";

const STORAGE_KEY = "keigap_community_threads_v1";
const CHANGE_EVENT = "keigap:community-change";

let cachedRaw: string | null | undefined;
let cachedThreads: readonly CommunityThread[] = SAMPLE_COMMUNITY_THREADS;

function readThreads(): readonly CommunityThread[] {
  if (typeof window === "undefined") return SAMPLE_COMMUNITY_THREADS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedThreads;
    cachedRaw = raw;
    if (!raw) {
      cachedThreads = SAMPLE_COMMUNITY_THREADS;
      return SAMPLE_COMMUNITY_THREADS;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedThreads = Array.isArray(parsed)
      ? (parsed as CommunityThread[])
      : SAMPLE_COMMUNITY_THREADS;
    return cachedThreads;
  } catch {
    return SAMPLE_COMMUNITY_THREADS;
  }
}

function subscribeThreads(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): readonly CommunityThread[] {
  return SAMPLE_COMMUNITY_THREADS;
}

function writeThreads(next: readonly CommunityThread[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedThreads = next;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function addCommunityThread(
  thread: Omit<CommunityThread, "id" | "createdAt" | "replies">
): void {
  const current = readThreads();
  const nextThread: CommunityThread = {
    ...thread,
    id: `thread-${current.length + 1}`,
    createdAt: "Just now",
    replies: [],
  };
  writeThreads([nextThread, ...current]);
}

export function addCommunityReply(
  threadId: string,
  reply: Omit<CommunityReply, "id" | "createdAt">
): void {
  const current = readThreads();
  const next = current.map((thread) => {
    if (thread.id !== threadId) return thread;
    const nextReply: CommunityReply = {
      ...reply,
      id: `${thread.id}-reply-${thread.replies.length + 1}`,
      createdAt: "Just now",
    };
    return { ...thread, replies: [...thread.replies, nextReply] };
  });
  writeThreads(next);
}

/**
 * Hydration-safe reactive hook returning Community Q&A threads.
 */
export function useCommunityThreads(): readonly CommunityThread[] {
  return useSyncExternalStore(
    subscribeThreads,
    readThreads,
    getServerSnapshot
  );
}

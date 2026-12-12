"use client";

import { useSyncExternalStore } from "react";
import { MENTORS } from "@/data/keigap";
import type { DirectMessage, MentorConversation } from "@/types/keigap";

const STORAGE_KEY = "keigap_messages_v1";
const CHANGE_EVENT = "keigap:messages-change";

const INITIAL_CONVERSATIONS: readonly MentorConversation[] = [
  {
    mentorId: MENTORS[0].id,
    messages: [
      {
        id: "msg-m1-1",
        sender: "mentor",
        authorName: MENTORS[0].name,
        body: "Welcome! Feel free to share which Computer Science modules or German universities you are currently comparing.",
        timestamp: "Sample message",
      },
      {
        id: "msg-m1-2",
        sender: "member",
        authorName: "Tariq Lone",
        body: "Thank you! I am shortlisting Master’s options and trying to organize my transcript and referee timeline.",
        timestamp: "Sample message",
      },
    ],
  },
  {
    mentorId: MENTORS[1].id,
    messages: [
      {
        id: "msg-m2-1",
        sender: "mentor",
        authorName: MENTORS[1].name,
        body: "Happy to share how I planned deadlines and housing research in the Netherlands.",
        timestamp: "Sample message",
      },
    ],
  },
  {
    mentorId: MENTORS[2].id,
    messages: [],
  },
];

let cachedRaw: string | null | undefined;
let cachedConversations: readonly MentorConversation[] = INITIAL_CONVERSATIONS;

function readConversations(): readonly MentorConversation[] {
  if (typeof window === "undefined") return INITIAL_CONVERSATIONS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedConversations;
    cachedRaw = raw;
    if (!raw) {
      cachedConversations = INITIAL_CONVERSATIONS;
      return INITIAL_CONVERSATIONS;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedConversations = Array.isArray(parsed)
      ? (parsed as MentorConversation[])
      : INITIAL_CONVERSATIONS;
    return cachedConversations;
  } catch {
    return INITIAL_CONVERSATIONS;
  }
}

function subscribeConversations(callback: () => void): () => void {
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

function getServerSnapshot(): readonly MentorConversation[] {
  return INITIAL_CONVERSATIONS;
}

function writeConversations(next: readonly MentorConversation[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedConversations = next;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function sendDirectMessage(
  mentorId: string,
  body: string,
  authorName: string
): void {
  const current = readConversations();
  const exists = current.some((item) => item.mentorId === mentorId);

  const buildNextMessage = (count: number): DirectMessage => ({
    id: `msg-${mentorId}-${count + 1}`,
    sender: "member",
    authorName,
    body,
    timestamp: "Saved on device",
  });

  const next = exists
    ? current.map((conv) =>
        conv.mentorId === mentorId
          ? {
              ...conv,
              messages: [...conv.messages, buildNextMessage(conv.messages.length)],
            }
          : conv
      )
    : [{ mentorId, messages: [buildNextMessage(0)] }, ...current];

  writeConversations(next);
}

export function resetConversations(): void {
  writeConversations(INITIAL_CONVERSATIONS);
}

/**
 * Hydration-safe reactive hook returning local device-only mentor conversations.
 */
export function useConversations(): readonly MentorConversation[] {
  return useSyncExternalStore(
    subscribeConversations,
    readConversations,
    getServerSnapshot
  );
}

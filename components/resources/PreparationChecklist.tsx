"use client";

import { useState, useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { JOURNEY_SECTIONS, getScreenById } from "@/data/keigap";
import { cn } from "@/lib/utils";
import type { JourneySectionKey } from "@/types/keigap";

const CHECKLIST_STORAGE_KEY = "keigap_guide_checklist_v1";
const CHECKLIST_EVENT = "keigap:checklist-change";
const EMPTY_KEYS: readonly JourneySectionKey[] = [];

const SECTION_DESCRIPTIONS: Record<JourneySectionKey, string> = {
  background: "Clarify your academic starting point, degree goals, and eligibility.",
  shortlist: "Compare university modules, entry requirements, and realistic living costs.",
  timeline: "Work backwards from official deadlines and request academic references early.",
  application: "Organize transcripts, certificates, CVs, and statements in your own voice.",
  funding: "Review official scholarship providers separately from programme applications.",
  costs: "Record realistic tuition, housing, and setup budgets with currency and year.",
  arrival: "Check official visa, study-permit, accommodation, and arrival instructions.",
  lessons: "Review feedback, keep copies of submitted documents, and refine next steps.",
};

let cachedRaw: string | null | undefined;
let cachedKeys: readonly JourneySectionKey[] = EMPTY_KEYS;

function readChecklist(): readonly JourneySectionKey[] {
  if (typeof window === "undefined") return EMPTY_KEYS;
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedKeys;
    cachedRaw = raw;
    if (!raw) {
      cachedKeys = EMPTY_KEYS;
      return EMPTY_KEYS;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedKeys = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is JourneySectionKey =>
            typeof item === "string" && item in JOURNEY_SECTIONS
        )
      : EMPTY_KEYS;
    return cachedKeys;
  } catch {
    return EMPTY_KEYS;
  }
}

function subscribeChecklist(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === CHECKLIST_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(CHECKLIST_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHECKLIST_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): readonly JourneySectionKey[] {
  return EMPTY_KEYS;
}

function writeChecklist(next: readonly JourneySectionKey[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedKeys = next;
    window.dispatchEvent(new Event(CHECKLIST_EVENT));
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Interactive 8-step preparation checklist derived from JOURNEY_SECTIONS.
 * Reusable across /resources and /guide with browser persistence.
 */
export function PreparationChecklist() {
  const guideScreen = getScreenById("guide");
  const [justSaved, setJustSaved] = useState(false);
  const completedKeys = useSyncExternalStore(
    subscribeChecklist,
    readChecklist,
    getServerSnapshot
  );

  const entries = Object.entries(JOURNEY_SECTIONS) as [
    JourneySectionKey,
    string,
  ][];
  const progressPercent = Math.round(
    (completedKeys.length / entries.length) * 100
  );

  function toggleStep(key: JourneySectionKey) {
    const exists = completedKeys.includes(key);
    const next = exists
      ? completedKeys.filter((item) => item !== key)
      : [...completedKeys, key];
    setJustSaved(false);
    writeChecklist(next);
  }

  function handleSaveChecklist() {
    writeChecklist(completedKeys);
    setJustSaved(true);
  }

  return (
    <div id="preparation-checklist" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="brand" className="mb-2.5">
            {guideScreen.name}
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {guideScreen.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
            {guideScreen.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2.5 sm:items-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold text-foreground">
              {completedKeys.length} of {entries.length} completed
            </span>
            <Button
              type="button"
              variant={justSaved ? "secondary" : "primary"}
              size="sm"
              onClick={handleSaveChecklist}
            >
              {justSaved ? "Saved in browser" : guideScreen.cta}
            </Button>
            {completedKeys.length > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setJustSaved(false);
                  writeChecklist(EMPTY_KEYS);
                }}
              >
                Reset
              </Button>
            ) : null}
          </div>
          <div
            aria-label={`${progressPercent}% of preparation steps completed`}
            className="h-2 w-48 overflow-hidden rounded-full bg-surface-subtle"
          >
            <div
              className="h-full rounded-full bg-brand transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {entries.map(([key, label], index) => {
          const isDone = completedKeys.includes(key);
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isDone}
              onClick={() => toggleStep(key)}
              className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded-2xl"
            >
              <Card
                interactive
                padding="md"
                className={cn(
                  "h-full transition-colors",
                  isDone && "border-brand-border bg-brand-soft/45"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
                      isDone
                        ? "border-brand bg-brand text-white"
                        : "border-border-strong bg-surface text-transparent"
                    )}
                  >
                    <CheckCircleIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3
                  className={cn(
                    "mt-3 text-base font-semibold tracking-tight",
                    isDone ? "text-brand" : "text-foreground"
                  )}
                >
                  {label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {SECTION_DESCRIPTIONS[key]}
                </p>
              </Card>
            </button>
          );
        })}
      </div>
    </div>
  );
}

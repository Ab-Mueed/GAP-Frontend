"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon, CheckCircleIcon, PlusIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";
import {
  saveDocuments,
  useApplicationDraft,
  useHasHydrated,
} from "@/lib/application";
import { formatDateTime } from "@/lib/utils";
import type { ApplicationDocumentItem } from "@/types/keigap";

interface DocumentSlotConfig {
  id: string;
  kind: string;
  description: string;
  sampleFileName: string;
}

const DOCUMENT_SLOTS: readonly DocumentSlotConfig[] = [
  {
    id: "doc-transcript",
    kind: "Transcript or latest marksheet",
    description:
      "Official semester marksheets or school board transcript confirming your current score.",
    sampleFileName: "official-transcript-sample.pdf",
  },
  {
    id: "doc-conversion",
    kind: "CGPA conversion proof",
    description:
      "Official university conversion formula if your score is recorded on a CGPA or GPA scale.",
    sampleFileName: "cgpa-conversion-letter.pdf",
  },
  {
    id: "doc-degree",
    kind: "Qualification / degree certificate",
    description:
      "Required for graduated applicants; optional if you are currently completing your studies.",
    sampleFileName: "degree-certificate-sample.pdf",
  },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

/**
 * Step 4 (/documents): Academic documents & transcripts checklist/upload.
 */
export function DocumentsForm() {
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <Card padding="lg" className="min-h-[24rem] animate-pulse rounded-2xl">
        <div className="h-5 w-44 rounded bg-surface-subtle" />
        <div className="mt-6 space-y-3">
          <div className="h-20 rounded-xl bg-surface-subtle" />
          <div className="h-20 rounded-xl bg-surface-subtle" />
        </div>
      </Card>
    );
  }

  return <DocumentsFormInner />;
}

function DocumentsFormInner() {
  const router = useRouter();
  const screen = getScreenById("documents");
  const draft = useApplicationDraft();

  const isGraduated = draft?.academics?.graduated ?? false;

  const [docs, setDocs] = useState<ApplicationDocumentItem[]>(
    () => draft?.documents ?? []
  );
  const [error, setError] = useState<string | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);

  const savedAt = draft?.updatedAt ? formatDateTime(draft.updatedAt) : "";

  function isSlotRequired(slotId: string): boolean {
    if (slotId === "doc-transcript") return true;
    if (slotId === "doc-degree") return isGraduated;
    return false;
  }

  function upsertDoc(slot: DocumentSlotConfig, fileName: string, sizeLabel: string) {
    const entry: ApplicationDocumentItem = {
      id: slot.id,
      kind: slot.kind,
      required: isSlotRequired(slot.id),
      fileName,
      sizeLabel,
      uploadedAt: new Date().toISOString(),
    };

    setDocs((prev) => {
      const exists = prev.some((d) => d.id === slot.id);
      return exists
        ? prev.map((d) => (d.id === slot.id ? entry : d))
        : [...prev, entry];
    });
    setError(null);
    setDraftSaved(false);
  }

  function handleFileChange(
    slot: DocumentSlotConfig,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    if (!file) return;
    upsertDoc(slot, file.name, formatFileSize(file.size));
    event.target.value = "";
  }

  function handleRemove(slotId: string) {
    setDocs((prev) => prev.filter((item) => item.id !== slotId));
    setDraftSaved(false);
  }

  function hasRequiredDocs(currentDocs: ApplicationDocumentItem[]): boolean {
    const hasTranscript = currentDocs.some((d) => d.id === "doc-transcript");
    const hasDegree = !isGraduated || currentDocs.some((d) => d.id === "doc-degree");
    return hasTranscript && hasDegree;
  }

  function handleSaveDraft() {
    const isComplete =
      (draft?.completedSteps.includes("documents") ?? false) &&
      hasRequiredDocs(docs);
    saveDocuments(docs, { markComplete: isComplete });
    setDraftSaved(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasRequiredDocs(docs)) {
      setError(
        isGraduated
          ? "Attach both your transcript/marksheet and your qualification certificate to continue."
          : "Attach your official transcript or latest marksheet to continue."
      );
      return;
    }
    saveDocuments(docs, { markComplete: true });
    router.push(ROUTES.membership.submit);
  }

  return (
    <Card padding="lg" className="rounded-2xl">
      <form
        id="documents-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Step 4 of 5 · {screen.name}
          </p>
          {savedAt ? (
            <span className="text-xs text-muted">Last saved {savedAt}</span>
          ) : null}
        </div>

        <div className="space-y-4">
          {DOCUMENT_SLOTS.map((slot) => {
            const attached = docs.find((d) => d.id === slot.id);
            const required = isSlotRequired(slot.id);

            return (
              <div
                key={slot.id}
                className="rounded-2xl border border-border bg-background p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-semibold text-foreground sm:text-base">
                        {slot.kind}
                      </h2>
                      <Badge variant={required ? "brand" : "neutral"}>
                        {required ? "Required" : "Optional"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {slot.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle">
                      <PlusIcon className="h-3.5 w-3.5" />
                      <span>{attached ? "Replace file" : "Choose file"}</span>
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        className="sr-only"
                        onChange={(event) => handleFileChange(slot, event)}
                      />
                    </label>
                    {!attached ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          upsertDoc(slot, slot.sampleFileName, "240 KB")
                        }
                      >
                        Use sample file
                      </Button>
                    ) : null}
                  </div>
                </div>

                {attached ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-subtle px-4 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-foreground">
                      <CheckCircleIcon className="h-4 w-4 text-brand" />
                      <span>{attached.fileName}</span>
                      <span className="text-muted">({attached.sizeLabel})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemove(slot.id)}
                      className="font-medium text-muted transition-colors hover:text-red-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {error ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        ) : null}

        {draftSaved ? (
          <p className="text-xs font-medium text-brand">
            Document checklist saved in this browser.
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <ButtonLink
              href={ROUTES.membership.interview}
              variant="ghost"
              size="md"
            >
              Back to Questionnaire
            </ButtonLink>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleSaveDraft}
            >
              Save draft
            </Button>
          </div>

          <Button type="submit" variant="primary" size="md">
            <span>{screen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </div>
      </form>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { AdminStatusPill } from "@/components/admin/AdminStatusPill";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";
import { updateAlumniDecision, useAdminState } from "@/lib/admin";
import { cn } from "@/lib/utils";
import type { AdminAlumniSubmission } from "@/types/keigap";

const CHECK_LABELS: {
  key: keyof AdminAlumniSubmission["checks"];
  label: string;
}[] = [
  { key: "useful", label: "Practical & structured across 8 sections" },
  { key: "redacted", label: "Personal identifiers redacted" },
  { key: "permission", label: "Sharing rights confirmed" },
];

/**
 * Alumni Library submission review queue for /admin/alumni.
 */
export function AlumniReviewQueue() {
  const alumniScreen = getScreenById("admin-alumni");
  const { alumni } = useAdminState();
  const [notes, setNotes] = useState<Record<string, string>>({});

  function toggleCheck(
    item: AdminAlumniSubmission,
    key: keyof AdminAlumniSubmission["checks"]
  ) {
    updateAlumniDecision(item.id, item.status, notes[item.id] ?? item.reviewerNote, {
      ...item.checks,
      [key]: !item.checks[key],
    });
  }

  return (
    <div className="space-y-6">
      {alumni.map((item) => {
        const allChecked =
          item.checks.useful && item.checks.redacted && item.checks.permission;
        const noteValue = notes[item.id] ?? item.reviewerNote;

        return (
          <Card key={item.id} padding="lg" className="rounded-2xl">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AdminStatusPill status={item.status} />
                <span className="text-xs text-muted">{item.submittedLabel}</span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground">
                {item.title}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted sm:text-sm">
                <span className="font-medium text-foreground">
                  By {item.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCapIcon className="h-3.5 w-3.5 text-brand" />
                  {item.university} ({item.degree})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {item.country} · {item.subject}
                </span>
              </div>
            </CardHeader>

            <CardContent className="mt-4 space-y-5">
              <p className="text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {CHECK_LABELS.map(({ key, label }) => {
                  const checked = item.checks[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleCheck(item, key)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer",
                        checked
                          ? "border-brand-border bg-brand-soft/60 text-foreground"
                          : "border-border bg-surface text-muted hover:border-border-strong"
                      )}
                    >
                      <CheckCircleIcon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          checked ? "text-brand" : "text-muted/50"
                        )}
                      />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <FormField
                id={`alumni-note-${item.id}`}
                label="Editorial note"
                hint="Optional feedback if requesting edits before publication."
              >
                <TextareaInput
                  id={`alumni-note-${item.id}`}
                  rows={2}
                  placeholder="Note any sections to tighten or identifiers to redact..."
                  value={noteValue}
                  onChange={(event) =>
                    setNotes((prev) => ({
                      ...prev,
                      [item.id]: event.target.value,
                    }))
                  }
                />
              </FormField>
            </CardContent>

            <CardFooter className="flex-wrap gap-3">
              <span className="text-xs text-muted">
                {allChecked
                  ? "All moderation checks verified"
                  : "Confirm all three checks before publishing"}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    updateAlumniDecision(
                      item.id,
                      "edits",
                      noteValue || "Please verify personal details are redacted."
                    )
                  }
                >
                  Request edits
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={!allChecked}
                  onClick={() =>
                    updateAlumniDecision(
                      item.id,
                      "approved",
                      noteValue || "Approved for Alumni Library publication."
                    )
                  }
                >
                  <span>{alumniScreen.cta}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}

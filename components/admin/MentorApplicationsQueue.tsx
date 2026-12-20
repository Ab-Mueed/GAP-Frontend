"use client";

import { useState } from "react";
import { AdminStatusPill } from "@/components/admin/AdminStatusPill";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";
import { updateMentorDecision, useAdminState } from "@/lib/admin";

/**
 * Volunteer mentor review queue for /admin/mentors.
 */
export function MentorApplicationsQueue() {
  const mentorScreen = getScreenById("admin-mentors");
  const { mentors } = useAdminState();
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {mentors.map((mentor) => {
        const noteValue = notes[mentor.id] ?? mentor.reviewerNote;

        return (
          <Card key={mentor.id} padding="lg" className="rounded-2xl">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AdminStatusPill status={mentor.status} />
                <span className="text-xs text-muted">
                  {mentor.submittedLabel}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground">
                {mentor.name}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <GraduationCapIcon className="h-3.5 w-3.5 text-brand" />
                  {mentor.university}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {mentor.country} · {mentor.degree}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{mentor.subject}</p>
            </CardHeader>

            <CardContent className="mt-4 space-y-4">
              <div className="rounded-xl bg-surface-subtle p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Mentor introduction
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                  {mentor.bio}
                </p>
              </div>

              <FormField
                id={`mentor-note-${mentor.id}`}
                label="Reviewer note"
              >
                <TextareaInput
                  id={`mentor-note-${mentor.id}`}
                  rows={2}
                  placeholder="Optional verification note..."
                  value={noteValue}
                  onChange={(event) =>
                    setNotes((prev) => ({
                      ...prev,
                      [mentor.id]: event.target.value,
                    }))
                  }
                />
              </FormField>
            </CardContent>

            <CardFooter className="flex-wrap gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateMentorDecision(
                    mentor.id,
                    "declined",
                    noteValue || "Could not verify university details."
                  )
                }
              >
                Decline
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() =>
                  updateMentorDecision(
                    mentor.id,
                    "approved",
                    noteValue || "Verified volunteer mentor profile."
                  )
                }
              >
                <span>{mentorScreen.cta}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}

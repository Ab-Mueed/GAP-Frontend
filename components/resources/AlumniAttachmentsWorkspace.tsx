"use client";

import { useState } from "react";
import { AttachmentManager } from "@/components/resources/AttachmentManager";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, SelectInput } from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";
import {
  saveContribution,
  saveSharedAttachments,
  useContributions,
  useSharedAttachments,
  type ContributionAttachment,
} from "@/lib/contributions";

const REDACTION_CHECKS = [
  "Remove personal phone numbers, home addresses, and passport or ID numbers",
  "Redact referee names, emails, and private signatures from uploaded statements",
  "Confirm you hold permission to share any templates or checklists publicly",
] as const;

/**
 * Dedicated Alumni Attachments manager (/journey-files) reusing AttachmentManager
 * to save materials onto a contribution draft or a shared starter-template library.
 */
export function AlumniAttachmentsWorkspace() {
  const filesScreen = getScreenById("journey-files");
  const contributions = useContributions();
  const sharedAttachments = useSharedAttachments();

  const [targetId, setTargetId] = useState<string>("standalone");
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const selectedContribution = contributions.find(
    (item) => item.id === targetId
  );

  const activeAttachments = selectedContribution
    ? selectedContribution.attachments
    : sharedAttachments;

  function handleAttachmentsChange(next: ContributionAttachment[]) {
    setSavedMessage(null);
    if (selectedContribution) {
      saveContribution({
        ...selectedContribution,
        attachments: next,
        updatedAt: new Date().toISOString(),
      });
      return;
    }
    saveSharedAttachments(next);
  }

  function handleSave() {
    if (selectedContribution) {
      saveContribution({
        ...selectedContribution,
        attachments: [...selectedContribution.attachments],
        updatedAt: new Date().toISOString(),
      });
      setSavedMessage(
        `Saved ${selectedContribution.attachments.length} attachment(s) to "${selectedContribution.title}".`
      );
      return;
    }

    saveSharedAttachments(sharedAttachments);
    setSavedMessage(
      `Saved ${sharedAttachments.length} attachment(s) to your browser library.`
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        {savedMessage ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/70 p-4"
          >
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <p className="text-sm font-medium text-foreground">{savedMessage}</p>
          </div>
        ) : null}

        <Card padding="lg">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="brand">{filesScreen.name}</Badge>
              <span className="text-xs font-medium text-muted">
                {activeAttachments.length}{" "}
                {activeAttachments.length === 1 ? "file" : "files"} attached
              </span>
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              {filesScreen.title}
            </h2>
            <p className="text-sm text-muted">{filesScreen.description}</p>
          </CardHeader>

          <CardContent className="mt-5 space-y-6">
            <FormField
              id="attachment-target"
              label="Attach materials to"
              hint="Choose an existing journey draft or save as standalone reusable templates."
            >
              <SelectInput
                id="attachment-target"
                value={targetId}
                onChange={(event) => {
                  setTargetId(event.target.value);
                  setSavedMessage(null);
                }}
              >
                <option value="standalone">
                  Reusable starter templates (standalone)
                </option>
                {contributions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} ({item.status})
                  </option>
                ))}
              </SelectInput>
            </FormField>

            <AttachmentManager
              attachments={activeAttachments}
              onChange={handleAttachmentsChange}
            />
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink href={ROUTES.journeyEdit} variant="outline" size="md">
              Open contribution editor
            </ButtonLink>
            <Button type="button" variant="primary" size="md" onClick={handleSave}>
              <span>{filesScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>

      <aside className="space-y-5 lg:col-span-4">
        <Card padding="lg" className="bg-surface-subtle/60">
          <CardHeader>
            <Badge variant="neutral" className="w-fit">
              Privacy checklist
            </Badge>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
              Before saving attachments
            </h2>
          </CardHeader>
          <CardContent className="mt-3">
            <ul className="space-y-3">
              {REDACTION_CHECKS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <ButtonLink href={ROUTES.alumni} variant="ghost" size="sm" className="px-0 text-brand">
              <span>Back to Alumni Library</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          </CardFooter>
        </Card>
      </aside>
    </div>
  );
}

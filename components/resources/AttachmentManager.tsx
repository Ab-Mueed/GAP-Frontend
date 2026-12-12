"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import {
  ATTACHMENT_CATEGORIES,
  type ContributionAttachment,
} from "@/lib/contributions";

interface AttachmentManagerProps {
  attachments: readonly ContributionAttachment[];
  onChange: (next: ContributionAttachment[]) => void;
}

/**
 * Reusable redacted attachment uploader & list manager shared between
 * ContributionEditor (/journey-edit) and AlumniAttachmentsWorkspace (/journey-files).
 */
export function AttachmentManager({
  attachments,
  onChange,
}: AttachmentManagerProps) {
  const [name, setName] = useState("");
  const [category, setCategory] =
    useState<ContributionAttachment["category"]>("Redacted CV");
  const [note, setNote] = useState("");
  const [nameError, setNameError] = useState<string | undefined>();

  function handleAdd() {
    if (!name.trim()) {
      setNameError("Enter a descriptive file name (e.g. redacted-cv.pdf).");
      return;
    }

    const nextAttachment: ContributionAttachment = {
      id: `att-${attachments.length + 1}-${name.trim().toLowerCase().replace(/\s+/g, "-")}`,
      name: name.trim(),
      category,
      note: note.trim() || "Redacted starting template",
    };

    onChange([...attachments, nextAttachment]);
    setName("");
    setNote("");
    setNameError(undefined);
  }

  function handleRemove(id: string) {
    onChange(attachments.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <FormField
            id="attachment-name"
            label="Redacted file title"
            error={nameError}
          >
            <TextInput
              id="attachment-name"
              value={name}
              hasError={Boolean(nameError)}
              placeholder="e.g. cv-template-redacted.pdf"
              onChange={(event) => {
                setName(event.target.value);
                if (nameError) setNameError(undefined);
              }}
            />
          </FormField>
        </div>

        <div className="sm:col-span-4">
          <FormField id="attachment-category" label="Material type">
            <SelectInput
              id="attachment-category"
              value={category}
              onChange={(event) =>
                setCategory(
                  event.target.value as ContributionAttachment["category"]
                )
              }
            >
              {ATTACHMENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </FormField>
        </div>

        <div className="flex items-end sm:col-span-3">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleAdd}
            className="w-full"
          >
            Add file
          </Button>
        </div>
      </div>

      <FormField id="attachment-note" label="Redaction & sharing note">
        <TextInput
          id="attachment-note"
          value={note}
          placeholder="e.g. Removed phone, home address, and referee emails"
          onChange={(event) => setNote(event.target.value)}
        />
      </FormField>

      {attachments.length > 0 ? (
        <ul className="space-y-2 border-t border-border pt-4">
          {attachments.map((file) => (
            <li
              key={file.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
            >
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-foreground">{file.name}</p>
                  <Badge variant="neutral">{file.category}</Badge>
                </div>
                <p className="text-xs text-muted">{file.note}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleRemove(file.id)}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

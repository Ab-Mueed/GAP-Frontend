"use client";

import { BookmarkIcon } from "@/components/ui/Icons";
import {
  toggleShortlistProgram,
  useShortlistedProgramIds,
} from "@/lib/shortlist";
import { cn } from "@/lib/utils";

interface SaveProgramButtonProps {
  programId: string;
  programName: string;
}

/**
 * Compact bookmark toggle island allowing any ProgramCard to add/remove
 * a programme from the user's browser shortlist.
 */
export function SaveProgramButton({
  programId,
  programName,
}: SaveProgramButtonProps) {
  const savedIds = useShortlistedProgramIds();
  const isSaved = savedIds.includes(programId);

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Remove ${programName} from saved shortlist`
          : `Save ${programName} to shortlist`
      }
      onClick={() => toggleShortlistProgram(programId)}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        isSaved
          ? "border-brand-border bg-brand-soft text-brand"
          : "border-border bg-surface text-muted hover:border-brand-border hover:text-brand"
      )}
    >
      <BookmarkIcon filled={isSaved} className="h-3.5 w-3.5" />
    </button>
  );
}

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
  showLabel?: boolean;
  className?: string;
}

/**
 * Reusable bookmark toggle island allowing any ProgramCard or Programme overview
 * to add/remove a programme from the user's browser shortlist.
 */
export function SaveProgramButton({
  programId,
  programName,
  showLabel = false,
  className,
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
        "inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        showLabel
          ? cn(
              "h-11 gap-2 border px-4 text-sm font-medium whitespace-nowrap",
              isSaved
                ? "border-brand-border bg-brand-soft text-brand"
                : "border-border-strong bg-surface text-muted hover:border-brand-border hover:text-brand"
            )
          : cn(
              "h-8 w-8",
              isSaved
                ? "bg-brand-soft text-brand"
                : "text-muted hover:bg-surface-subtle hover:text-foreground"
            ),
        className
      )}
    >
      <BookmarkIcon filled={isSaved} className="h-4 w-4 shrink-0" />
      {showLabel ? (
        <span>{isSaved ? "Saved to shortlist" : "Save to shortlist"}</span>
      ) : null}
    </button>
  );
}

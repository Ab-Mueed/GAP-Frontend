"use client";

import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { TextInput } from "@/components/ui/FormField";
import { SearchIcon } from "@/components/ui/Icons";

interface FilterToolbarProps {
  searchId: string;
  searchValue: string;
  onSearchChange: (next: string) => void;
  searchPlaceholder: string;
  searchAriaLabel: string;
  selectControls?: ReactNode;
  tabs?: ReactNode;
  actions?: ReactNode;
  resultCount: number;
  totalCount: number;
  resultLabel: string;
  statusBadge?: string;
}

/**
 * Reusable search + filter toolbar shared across directory and search pages
 * (Programme search, Mentor directory, Scholarships, Alumni Library).
 */
export function FilterToolbar({
  searchId,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  searchAriaLabel,
  selectControls,
  tabs,
  actions,
  resultCount,
  totalCount,
  resultLabel,
  statusBadge,
}: FilterToolbarProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <label htmlFor={searchId} className="sr-only">
              {searchAriaLabel}
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <TextInput
              id={searchId}
              type="search"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder}
              className="pl-10"
            />
          </div>
          {selectControls}
        </div>

        {tabs || actions ? (
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>{tabs}</div>
            <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p>
          Showing{" "}
          <span className="font-semibold text-foreground">{resultCount}</span>{" "}
          of {totalCount} {resultLabel}
        </p>
        {statusBadge ? <Badge variant="neutral">{statusBadge}</Badge> : null}
      </div>
    </div>
  );
}

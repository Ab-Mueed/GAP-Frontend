"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { ProgrammeSearchBar } from "@/components/programs/ProgrammeSearchBar";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchIcon } from "@/components/ui/Icons";
import { PROGRAMS } from "@/data/keigap";
import { cn } from "@/lib/utils";
import type { DegreeLevel } from "@/types/keigap";

type DegreeFilter = "all" | DegreeLevel;

const SUBJECT_FILTER_ORDER = [
  "Technology",
  "Business",
  "Arts & design",
  "Environment",
  "Social sciences",
] as const;

interface ProgramSearchExplorerProps {
  initialQuery?: string;
  initialDegree?: DegreeFilter;
  initialCountry?: string;
  initialSubject?: string;
}

/**
 * Interactive programme search & subject-pill explorer for /programs.
 * Reuses ProgrammeSearchBar, ProgramCard, and EmptyState.
 */
export function ProgramSearchExplorer({
  initialQuery = "",
  initialDegree = "all",
  initialCountry = "all",
  initialSubject = "all",
}: ProgramSearchExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [degree, setDegree] = useState<string>(initialDegree);
  const [country, setCountry] = useState(initialCountry);
  const [subject, setSubject] = useState(initialSubject);

  const subjectPills = useMemo(() => {
    const available = new Set(PROGRAMS.map((item) => item.subject));
    const ordered = SUBJECT_FILTER_ORDER.filter((item) => available.has(item));
    const extras = Array.from(available).filter(
      (item) =>
        !SUBJECT_FILTER_ORDER.includes(
          item as (typeof SUBJECT_FILTER_ORDER)[number]
        )
    );
    return ["all", ...ordered, ...extras];
  }, []);

  const filteredPrograms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROGRAMS.filter((program) => {
      if (degree !== "all" && program.degree !== degree) return false;
      if (country !== "all" && program.country !== country) return false;
      if (subject !== "all" && program.subject !== subject) return false;

      if (!normalizedQuery) return true;
      return (
        program.name.toLowerCase().includes(normalizedQuery) ||
        program.university.toLowerCase().includes(normalizedQuery) ||
        (program.city?.toLowerCase().includes(normalizedQuery) ?? false) ||
        program.country.toLowerCase().includes(normalizedQuery) ||
        program.subject.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, degree, country, subject]);

  const hasActiveFilters =
    query.trim() !== "" ||
    degree !== "all" ||
    country !== "all" ||
    subject !== "all";

  function handleReset() {
    setQuery("");
    setDegree("all");
    setCountry("all");
    setSubject("all");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="space-y-7">
      <div className="space-y-4">
        <ProgrammeSearchBar
          idPrefix="programs-page"
          query={query}
          onQueryChange={setQuery}
          degree={degree}
          onDegreeChange={setDegree}
          country={country}
          onCountryChange={setCountry}
          onSubmit={handleSubmit}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter programmes by subject"
            className="flex flex-wrap items-center gap-2"
          >
            {subjectPills.map((item) => {
              const isAll = item === "all";
              const isActive = subject === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSubject(item)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    isActive
                      ? "border-brand-border bg-brand-soft text-brand"
                      : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
                  )}
                >
                  {isAll ? "All subjects" : item}
                </button>
              );
            })}
          </div>

          {hasActiveFilters ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
            >
              Reset filters
            </Button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          {filteredPrograms.length}{" "}
          {filteredPrograms.length === 1
            ? "curated starting point"
            : "curated starting points"}
        </span>
        <span>Illustrative selection · Confirm details with universities</span>
      </div>

      {filteredPrograms.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchIcon className="h-5 w-5" />}
          title="No programmes match those filters"
          description="Try clearing your search query, country selection, degree level, or subject filter."
          action={
            <Button type="button" variant="secondary" onClick={handleReset}>
              Show all programs
            </Button>
          }
        />
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SelectInput, TextInput } from "@/components/ui/FormField";
import { BookmarkIcon, SearchIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { FIELD_LABELS, PROGRAMS } from "@/data/keigap";
import { useShortlistedProgramIds } from "@/lib/shortlist";
import { cn } from "@/lib/utils";
import type { DegreeLevel } from "@/types/keigap";

type DegreeFilter = "all" | DegreeLevel;

/**
 * Interactive programme search & filter explorer for /programs.
 * Reuses ProgramCard, SegmentedTabs, FormField inputs, and EmptyState.
 */
export function ProgramSearchExplorer() {
  const savedIds = useShortlistedProgramIds();

  const [query, setQuery] = useState("");
  const [degree, setDegree] = useState<DegreeFilter>("all");
  const [country, setCountry] = useState("all");
  const [subject, setSubject] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);

  const countries = useMemo(
    () => Array.from(new Set(PROGRAMS.map((item) => item.country))).sort(),
    []
  );

  const subjects = useMemo(
    () => Array.from(new Set(PROGRAMS.map((item) => item.subject))).sort(),
    []
  );

  const degreeOptions: TabOption<DegreeFilter>[] = useMemo(
    () => [
      { value: "all", label: "All degrees", count: PROGRAMS.length },
      {
        value: "Bachelor’s",
        label: "Bachelor’s",
        count: PROGRAMS.filter((p) => p.degree === "Bachelor’s").length,
      },
      {
        value: "Master’s",
        label: "Master’s",
        count: PROGRAMS.filter((p) => p.degree === "Master’s").length,
      },
    ],
    []
  );

  const filteredPrograms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROGRAMS.filter((program) => {
      if (degree !== "all" && program.degree !== degree) return false;
      if (country !== "all" && program.country !== country) return false;
      if (subject !== "all" && program.subject !== subject) return false;
      if (savedOnly && !savedIds.includes(program.id)) return false;

      if (!normalizedQuery) return true;
      return (
        program.name.toLowerCase().includes(normalizedQuery) ||
        program.university.toLowerCase().includes(normalizedQuery) ||
        program.country.toLowerCase().includes(normalizedQuery) ||
        program.subject.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, degree, country, subject, savedOnly, savedIds]);

  const hasActiveFilters =
    query.trim() !== "" ||
    degree !== "all" ||
    country !== "all" ||
    subject !== "all" ||
    savedOnly;

  function handleReset() {
    setQuery("");
    setDegree("all");
    setCountry("all");
    setSubject("all");
    setSavedOnly(false);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <label htmlFor="programme-search-input" className="sr-only">
              Search programmes, universities, subjects, or countries
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <TextInput
              id="programme-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by programme, university, subject, or country..."
              className="pl-10"
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="programme-country-filter" className="sr-only">
              {FIELD_LABELS.country}
            </label>
            <SelectInput
              id="programme-country-filter"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            >
              <option value="all">All countries</option>
              {countries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="programme-subject-filter" className="sr-only">
              {FIELD_LABELS.subject}
            </label>
            <SelectInput
              id="programme-subject-filter"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            >
              <option value="all">All subjects</option>
              {subjects.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <SegmentedTabs
            ariaLabel="Filter programmes by degree level"
            options={degreeOptions}
            value={degree}
            onChange={setDegree}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                savedOnly
                  ? "border-brand-border bg-brand-soft text-brand"
                  : "border-border-strong bg-surface text-muted hover:border-brand-border hover:text-foreground"
              )}
            >
              <BookmarkIcon filled={savedOnly} className="h-3.5 w-3.5" />
              <span>Shortlist ({savedIds.length})</span>
            </button>

            <ButtonLink href="/saved" variant="outline" size="sm">
              Open shortlist
            </ButtonLink>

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
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p>
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filteredPrograms.length}
          </span>{" "}
          of {PROGRAMS.length} illustrative starting points
        </p>
        <Badge variant="neutral">
          Confirm entry requirements with the official university
        </Badge>
      </div>

      {filteredPrograms.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchIcon className="h-5 w-5" />}
          title={
            savedOnly && savedIds.length === 0
              ? "Your shortlist is empty"
              : "No programmes match those filters"
          }
          description={
            savedOnly && savedIds.length === 0
              ? "Click the bookmark button on any programme card to keep starting points together."
              : "Try clearing one of your search terms, country filters, or degree filters."
          }
          action={
            <Button type="button" variant="secondary" onClick={handleReset}>
              Show all programmes
            </Button>
          }
        />
      )}
    </div>
  );
}

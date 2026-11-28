"use client";

import { useMemo, useState } from "react";
import { MentorCard } from "@/components/cards/MentorCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { SelectInput } from "@/components/ui/FormField";
import { CheckCircleIcon, UsersIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { FIELD_LABELS, MENTORS } from "@/data/keigap";
import { cn } from "@/lib/utils";
import type { DegreeLevel } from "@/types/keigap";

type DegreeFilter = "all" | DegreeLevel;

/**
 * Interactive mentor directory filter & search explorer for /mentors.
 * Reuses FilterToolbar, MentorCard, SegmentedTabs, and EmptyState.
 */
export function MentorDirectoryExplorer() {
  const [query, setQuery] = useState("");
  const [degree, setDegree] = useState<DegreeFilter>("all");
  const [country, setCountry] = useState("all");
  const [subject, setSubject] = useState("all");
  const [openSlotsOnly, setOpenSlotsOnly] = useState(false);

  const countries = useMemo(
    () => Array.from(new Set(MENTORS.map((item) => item.country))).sort(),
    []
  );

  const subjects = useMemo(
    () => Array.from(new Set(MENTORS.map((item) => item.subject))).sort(),
    []
  );

  const openSlotsCount = useMemo(
    () => MENTORS.filter((mentor) => mentor.capacity < mentor.max).length,
    []
  );

  const degreeOptions: TabOption<DegreeFilter>[] = useMemo(
    () => [
      { value: "all", label: "All degrees", count: MENTORS.length },
      {
        value: "Bachelor’s",
        label: "Bachelor’s",
        count: MENTORS.filter((m) => m.degree === "Bachelor’s").length,
      },
      {
        value: "Master’s",
        label: "Master’s",
        count: MENTORS.filter((m) => m.degree === "Master’s").length,
      },
    ],
    []
  );

  const filteredMentors = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return MENTORS.filter((mentor) => {
      if (degree !== "all" && mentor.degree !== degree) return false;
      if (country !== "all" && mentor.country !== country) return false;
      if (subject !== "all" && mentor.subject !== subject) return false;
      if (openSlotsOnly && mentor.capacity >= mentor.max) return false;

      if (!normalizedQuery) return true;
      return (
        mentor.name.toLowerCase().includes(normalizedQuery) ||
        mentor.university.toLowerCase().includes(normalizedQuery) ||
        mentor.country.toLowerCase().includes(normalizedQuery) ||
        mentor.subject.toLowerCase().includes(normalizedQuery) ||
        mentor.bio.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, degree, country, subject, openSlotsOnly]);

  const hasActiveFilters =
    query.trim() !== "" ||
    degree !== "all" ||
    country !== "all" ||
    subject !== "all" ||
    openSlotsOnly;

  function handleReset() {
    setQuery("");
    setDegree("all");
    setCountry("all");
    setSubject("all");
    setOpenSlotsOnly(false);
  }

  return (
    <div className="space-y-8">
      <FilterToolbar
        searchId="mentor-search-input"
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search by mentor name, university, subject, or country..."
        searchAriaLabel="Search mentors by name, university, subject, or country"
        selectControls={
          <>
            <div className="lg:col-span-3">
              <label htmlFor="mentor-country-filter" className="sr-only">
                {FIELD_LABELS.country}
              </label>
              <SelectInput
                id="mentor-country-filter"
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
              <label htmlFor="mentor-subject-filter" className="sr-only">
                {FIELD_LABELS.subject}
              </label>
              <SelectInput
                id="mentor-subject-filter"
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
          </>
        }
        tabs={
          <SegmentedTabs
            ariaLabel="Filter mentors by degree background"
            options={degreeOptions}
            value={degree}
            onChange={setDegree}
          />
        }
        actions={
          <>
            <button
              type="button"
              aria-pressed={openSlotsOnly}
              onClick={() => setOpenSlotsOnly((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                openSlotsOnly
                  ? "border-brand-border bg-brand-soft text-brand"
                  : "border-border-strong bg-surface text-muted hover:border-brand-border hover:text-foreground"
              )}
            >
              <CheckCircleIcon className="h-3.5 w-3.5" />
              <span>Open capacity ({openSlotsCount})</span>
            </button>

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
          </>
        }
        resultCount={filteredMentors.length}
        totalCount={MENTORS.length}
        resultLabel="fictional mentor examples"
        statusBadge="Member contact unlocks after application approval"
      />

      {filteredMentors.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {filteredMentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<UsersIcon className="h-5 w-5" />}
          title="No mentors match those filters"
          description="Try clearing your search query, subject, country, or open-capacity filter."
          action={
            <Button type="button" variant="secondary" onClick={handleReset}>
              Show all mentors
            </Button>
          }
        />
      )}
    </div>
  );
}

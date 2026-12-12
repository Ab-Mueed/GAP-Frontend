"use client";

import { useMemo, useState } from "react";
import { JourneyCard } from "@/components/cards/JourneyCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { SelectInput } from "@/components/ui/FormField";
import { BookOpenIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { FIELD_LABELS, JOURNEYS, getScreenById } from "@/data/keigap";
import type { DegreeLevel } from "@/types/keigap";

type DegreeFilter = "all" | DegreeLevel;

interface AlumniLibraryPreviewProps {
  showHeading?: boolean;
}

/**
 * Filterable Alumni Library showcase reusing FilterToolbar, SegmentedTabs,
 * JourneyCard, and EmptyState.
 */
export function AlumniLibraryPreview({
  showHeading = true,
}: AlumniLibraryPreviewProps) {
  const alumniScreen = getScreenById("alumni");
  const [query, setQuery] = useState("");
  const [degree, setDegree] = useState<DegreeFilter>("all");
  const [country, setCountry] = useState("all");

  const countries = useMemo(
    () => Array.from(new Set(JOURNEYS.map((item) => item.country))).sort(),
    []
  );

  const degreeOptions: TabOption<DegreeFilter>[] = useMemo(
    () => [
      { value: "all", label: "All degrees", count: JOURNEYS.length },
      {
        value: "Bachelor’s",
        label: "Bachelor’s",
        count: JOURNEYS.filter((j) => j.degree === "Bachelor’s").length,
      },
      {
        value: "Master’s",
        label: "Master’s",
        count: JOURNEYS.filter((j) => j.degree === "Master’s").length,
      },
    ],
    []
  );

  const filteredJourneys = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return JOURNEYS.filter((journey) => {
      if (degree !== "all" && journey.degree !== degree) return false;
      if (country !== "all" && journey.country !== country) return false;
      if (!normalized) return true;

      return (
        journey.title.toLowerCase().includes(normalized) ||
        journey.university.toLowerCase().includes(normalized) ||
        journey.country.toLowerCase().includes(normalized) ||
        journey.subject.toLowerCase().includes(normalized) ||
        journey.lessons.toLowerCase().includes(normalized)
      );
    });
  }, [query, degree, country]);

  const hasActiveFilters =
    query.trim() !== "" || degree !== "all" || country !== "all";

  function handleReset() {
    setQuery("");
    setDegree("all");
    setCountry("all");
  }

  return (
    <div id="alumni-library" className="scroll-mt-24 space-y-6">
      {showHeading ? (
        <div>
          <Badge variant="brand" className="mb-2.5">
            {alumniScreen.name}
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {alumniScreen.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {alumniScreen.description}
          </p>
        </div>
      ) : null}

      <FilterToolbar
        searchId="resources-journey-search"
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search alumni journeys by country, university, or subject..."
        searchAriaLabel="Search alumni journeys"
        selectControls={
          <div className="lg:col-span-6">
            <label htmlFor="resources-journey-country" className="sr-only">
              {FIELD_LABELS.country}
            </label>
            <SelectInput
              id="resources-journey-country"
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
        }
        tabs={
          <SegmentedTabs
            ariaLabel="Filter alumni journeys by degree"
            options={degreeOptions}
            value={degree}
            onChange={setDegree}
          />
        }
        actions={
          hasActiveFilters ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
            >
              Reset filters
            </Button>
          ) : null
        }
        resultCount={filteredJourneys.length}
        totalCount={JOURNEYS.length}
        resultLabel="sample alumni journeys"
        statusBadge="Experience examples — not official university guidance"
      />

      {filteredJourneys.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {filteredJourneys.map((journey) => (
            <JourneyCard key={journey.id} journey={journey} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<BookOpenIcon className="h-5 w-5" />}
          title="No sample journeys match those filters"
          description="Try clearing your search term, degree filter, or country selection."
          action={
            <Button type="button" variant="secondary" onClick={handleReset}>
              Show all journeys
            </Button>
          }
        />
      )}
    </div>
  );
}

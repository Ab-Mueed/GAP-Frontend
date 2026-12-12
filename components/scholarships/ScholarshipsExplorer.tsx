"use client";

import { useMemo, useState } from "react";
import { ScholarshipCard } from "@/components/cards/ScholarshipCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { SelectInput } from "@/components/ui/FormField";
import { AwardIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { FIELD_LABELS, SCHOLARSHIPS } from "@/data/keigap";

const FUNDING_NOTES = [
  "A listing here does not guarantee an award cycle is currently open.",
  "Check award eligibility separately from university programme admission.",
  "Record official application deadlines, currency, and required referee dates early.",
] as const;

/**
 * Interactive Member Spaces Scholarships explorer reusing FilterToolbar,
 * SegmentedTabs, ScholarshipCard, and EmptyState.
 */
export function ScholarshipsExplorer() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");

  const countries = useMemo(
    () => Array.from(new Set(SCHOLARSHIPS.map((item) => item.country))).sort(),
    []
  );

  const countryTabs: TabOption<string>[] = useMemo(
    () => [
      { value: "all", label: "All regions", count: SCHOLARSHIPS.length },
      ...countries.map((item) => ({
        value: item,
        label: item,
        count: SCHOLARSHIPS.filter((s) => s.country === item).length,
      })),
    ],
    [countries]
  );

  const filteredScholarships = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return SCHOLARSHIPS.filter((item) => {
      if (country !== "all" && item.country !== country) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.country.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, country]);

  const hasActiveFilters = query.trim() !== "" || country !== "all";

  function handleReset() {
    setQuery("");
    setCountry("all");
  }

  return (
    <div className="space-y-8">
      <FilterToolbar
        searchId="scholarship-search-input"
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search by scholarship name, country, or funding body..."
        searchAriaLabel="Search official scholarships by name, country, or description"
        selectControls={
          <div className="lg:col-span-6">
            <label htmlFor="scholarship-country-filter" className="sr-only">
              {FIELD_LABELS.country}
            </label>
            <SelectInput
              id="scholarship-country-filter"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            >
              <option value="all">All countries &amp; regions</option>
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
            ariaLabel="Filter scholarships by country or region"
            options={countryTabs}
            value={country}
            onChange={setCountry}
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
        resultCount={filteredScholarships.length}
        totalCount={SCHOLARSHIPS.length}
        resultLabel="official funding directories"
        statusBadge="Always verify open dates on the official provider site"
      />

      {filteredScholarships.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.name}
              scholarship={scholarship}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<AwardIcon className="h-5 w-5" />}
          title="No scholarships match those filters"
          description="Try clearing your search query or switching back to all countries and regions."
          action={
            <Button type="button" variant="secondary" onClick={handleReset}>
              Show all scholarships
            </Button>
          }
        />
      )}

      <Card padding="lg" className="bg-surface-subtle/60">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Badge variant="brand" className="mb-2.5">
              Planning guidance
            </Badge>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Keeping funding research reliable
            </h2>
            <p className="mt-1 text-sm text-muted">
              Treat directories as official starting points and cross-check
              current intake rules directly.
            </p>
          </div>
          <ul className="space-y-2.5 md:max-w-lg">
            {FUNDING_NOTES.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2.5 text-sm text-foreground/85"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}

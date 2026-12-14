"use client";

import { useMemo, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, SearchIcon } from "@/components/ui/Icons";
import { DEGREE_OPTIONS, PROGRAMS } from "@/data/keigap";

interface ProgrammeSearchBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  degree: string;
  onDegreeChange: (next: string) => void;
  country: string;
  onCountryChange: (next: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  idPrefix?: string;
}

/**
 * Reusable 4-segment programme search bar shared by HomeHero (/)
 * and ProgramSearchExplorer (/programs).
 */
export function ProgrammeSearchBar({
  query,
  onQueryChange,
  degree,
  onDegreeChange,
  country,
  onCountryChange,
  onSubmit,
  idPrefix = "programme-search",
}: ProgrammeSearchBarProps) {
  const countries = useMemo(
    () => Array.from(new Set(PROGRAMS.map((item) => item.country))).sort(),
    []
  );

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Search overseas programmes"
      className="flex flex-col divide-y divide-border rounded-xl border border-border bg-surface p-1.5 shadow-[0_8px_24px_-16px_rgba(23,33,28,0.12)] md:flex-row md:items-center md:divide-x md:divide-y-0"
    >
      <div className="relative flex flex-[1.5] items-center">
        <label htmlFor={`${idPrefix}-query`} className="sr-only">
          Subject or university
        </label>
        <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
        <input
          id={`${idPrefix}-query`}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Subject, university"
          className="h-11 w-full bg-transparent pr-3 pl-10 text-sm text-foreground placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="flex flex-1 items-center px-1">
        <label htmlFor={`${idPrefix}-degree`} className="sr-only">
          Degree level
        </label>
        <select
          id={`${idPrefix}-degree`}
          value={degree}
          onChange={(event) => onDegreeChange(event.target.value)}
          className="h-11 w-full bg-transparent px-3 text-sm text-foreground focus:outline-none cursor-pointer"
        >
          <option value="all">All degrees</option>
          {DEGREE_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-1 items-center px-1">
        <label htmlFor={`${idPrefix}-country`} className="sr-only">
          Country
        </label>
        <select
          id={`${idPrefix}-country`}
          value={country}
          onChange={(event) => onCountryChange(event.target.value)}
          className="h-11 w-full bg-transparent px-3 text-sm text-foreground focus:outline-none cursor-pointer"
        >
          <option value="all">Anywhere</option>
          {countries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-1.5 md:pt-0 md:pl-1.5">
        <Button
          type="submit"
          variant="primary"
          size="md"
          className="h-11 w-full px-5 text-sm whitespace-nowrap md:w-auto"
        >
          <span>Find programs</span>
          <ArrowRightIcon className="h-4 w-4 shrink-0" />
        </Button>
      </div>
    </form>
  );
}

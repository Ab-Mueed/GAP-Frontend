"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import { DEGREE_OPTIONS, HERO_SUBJECT_CHIPS, PROGRAMS } from "@/data/keigap";

/**
 * Multi-field programme search bar directly below the homepage hero.
 * Submits filters straight to /programs.
 */
export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [degree, setDegree] = useState("all");
  const [country, setCountry] = useState("all");

  const countries = useMemo(
    () => Array.from(new Set(PROGRAMS.map((item) => item.country))).sort(),
    []
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (degree !== "all") params.set("degree", degree);
    if (country !== "all") params.set("country", country);

    const qs = params.toString();
    router.push(qs ? `/programs?${qs}` : "/programs");
  }

  return (
    <div className="mt-6">
      <form
        onSubmit={handleSubmit}
        aria-label="Search overseas programmes"
        className="flex flex-col divide-y divide-border rounded-xl border border-border bg-surface p-1.5 shadow-[0_8px_24px_-16px_rgba(23,33,28,0.12)] md:flex-row md:items-center md:divide-x md:divide-y-0"
      >
        <div className="relative flex flex-[1.5] items-center">
          <label htmlFor="hero-search-query" className="sr-only">
            Subject or university
          </label>
          <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
          <input
            id="hero-search-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Subject, university"
            className="h-11 w-full bg-transparent pr-3 pl-10 text-sm text-foreground placeholder:text-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-1 items-center px-1">
          <label htmlFor="hero-search-degree" className="sr-only">
            Degree level
          </label>
          <select
            id="hero-search-degree"
            value={degree}
            onChange={(event) => setDegree(event.target.value)}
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
          <label htmlFor="hero-search-country" className="sr-only">
            Country
          </label>
          <select
            id="hero-search-country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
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

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
        <span>Not sure yet?</span>
        {HERO_SUBJECT_CHIPS.map((subject) => (
          <Link
            key={subject}
            href={`/programs?q=${encodeURIComponent(subject)}`}
            className="inline-flex items-center gap-1 font-medium text-foreground/80 transition-colors hover:text-brand"
          >
            <span>{subject}</span>
            <ArrowUpRightIcon className="h-3 w-3 text-muted" />
          </Link>
        ))}
      </div>
    </div>
  );
}

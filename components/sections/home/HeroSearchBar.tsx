"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ProgrammeSearchBar } from "@/components/programs/ProgrammeSearchBar";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { HERO_SUBJECT_CHIPS } from "@/data/keigap";

/**
 * Homepage search bar wrapper submitting filters directly to /programs.
 */
export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [degree, setDegree] = useState("all");
  const [country, setCountry] = useState("all");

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
      <ProgrammeSearchBar
        idPrefix="hero-search"
        query={query}
        onQueryChange={setQuery}
        degree={degree}
        onDegreeChange={setDegree}
        country={country}
        onCountryChange={setCountry}
        onSubmit={handleSubmit}
      />

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
        <span>Not sure yet?</span>
        {HERO_SUBJECT_CHIPS.map((subject) => (
          <Link
            key={subject}
            href={`/programs?subject=${encodeURIComponent(subject)}`}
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

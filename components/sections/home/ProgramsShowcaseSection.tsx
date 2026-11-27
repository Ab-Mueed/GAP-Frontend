"use client";

import { useMemo, useState } from "react";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { PROGRAMS, getScreenById } from "@/data/keigap";
import type { DegreeLevel } from "@/types/keigap";

type DegreeFilter = "all" | DegreeLevel;

/**
 * Interactive programme preview section reusing ProgramCard and SegmentedTabs.
 */
export function ProgramsShowcaseSection() {
  const [filter, setFilter] = useState<DegreeFilter>("all");
  const programsScreen = getScreenById("programs");

  const filterOptions: TabOption<DegreeFilter>[] = useMemo(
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

  const visiblePrograms = useMemo(() => {
    if (filter === "all") return PROGRAMS;
    return PROGRAMS.filter((program) => program.degree === filter);
  }, [filter]);

  return (
    <Section id="programmes">
      <SectionHeader
        eyebrow="Discover · Programmes"
        title={programsScreen.title}
        description={programsScreen.description}
        action={
          <SegmentedTabs
            ariaLabel="Filter sample programmes by degree level"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
          />
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePrograms.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>
    </Section>
  );
}

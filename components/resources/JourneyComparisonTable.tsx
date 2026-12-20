"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ChipSelect } from "@/components/ui/ChipSelect";
import {
  JOURNEYS,
  JOURNEY_SECTIONS,
  ROUTES,
  getScreenById,
} from "@/data/keigap";
import type { JourneySectionKey } from "@/types/keigap";

interface JourneyComparisonTableProps {
  showHeading?: boolean;
}

/**
 * Interactive side-by-side comparison of sample Alumni Library journeys
 * across all 8 identical JOURNEY_SECTIONS. Reusable on /resources and /compare.
 */
export function JourneyComparisonTable({
  showHeading = true,
}: JourneyComparisonTableProps) {
  const compareScreen = getScreenById("compare");
  const journeyTitles = useMemo(() => JOURNEYS.map((item) => item.title), []);
  const [selectedTitles, setSelectedTitles] = useState<string[]>([
    JOURNEYS[0].title,
    JOURNEYS[1].title,
  ]);

  const selectedJourneys = useMemo(
    () => JOURNEYS.filter((item) => selectedTitles.includes(item.title)),
    [selectedTitles]
  );

  const sectionEntries = Object.entries(JOURNEY_SECTIONS) as [
    JourneySectionKey,
    string,
  ][];

  function handleToggleTitle(title: string) {
    setSelectedTitles((prev) => {
      if (prev.includes(title)) {
        return prev.length > 2 ? prev.filter((item) => item !== title) : prev;
      }
      return prev.length >= 3 ? [...prev.slice(1), title] : [...prev, title];
    });
  }

  return (
    <div id="compare-journeys" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        {showHeading ? (
          <div>
            <Badge variant="brand" className="mb-2.5">
              {compareScreen.name}
            </Badge>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {compareScreen.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {compareScreen.description}
            </p>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold text-foreground">
              {compareScreen.cta}
            </p>
            <p className="text-xs text-muted">
              Comparing {selectedJourneys.length} of {JOURNEYS.length} published
              sample journeys
            </p>
          </div>
        )}

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted">
            Select 2 or 3 journeys to compare:
          </p>
          <ChipSelect
            multiple
            ariaLabel={compareScreen.cta}
            options={journeyTitles}
            value={selectedTitles}
            onChange={handleToggleTitle}
          />
        </div>
      </div>

      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-subtle/75">
                <th className="w-52 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
                  Section
                </th>
                {selectedJourneys.map((journey) => (
                  <th key={journey.id} className="px-5 py-4 align-top">
                    <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-medium text-brand">
                      {journey.country} · {journey.degree}
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-foreground">
                      <Link
                        href={ROUTES.alumniStory(journey.id)}
                        className="transition-colors hover:text-brand"
                      >
                        {journey.title}
                      </Link>
                    </p>
                    <p className="mt-0.5 text-xs font-normal text-muted">
                      {journey.university}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sectionEntries.map(([key, label]) => (
                <tr key={key} className="hover:bg-surface-subtle/35">
                  <th
                    scope="row"
                    className="px-5 py-4 align-top text-xs font-semibold uppercase tracking-wide text-brand"
                  >
                    {label}
                  </th>
                  {selectedJourneys.map((journey) => (
                    <td
                      key={`${journey.id}-${key}`}
                      className="px-5 py-4 align-top leading-relaxed text-foreground/85"
                    >
                      {journey[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

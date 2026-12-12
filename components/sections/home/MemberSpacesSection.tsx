"use client";

import Link from "next/link";
import { useState } from "react";
import { JourneyCard } from "@/components/cards/JourneyCard";
import { ScholarshipCard } from "@/components/cards/ScholarshipCard";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon, LockIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import {
  JOURNEYS,
  JOURNEY_SECTIONS,
  SCHOLARSHIPS,
  getScreenById,
} from "@/data/keigap";

type SpaceTab = "scholarships" | "alumni" | "structure";

const TAB_OPTIONS: readonly TabOption<SpaceTab>[] = [
  {
    value: "scholarships",
    label: "Scholarships",
    count: SCHOLARSHIPS.length,
  },
  {
    value: "alumni",
    label: "Alumni Library",
    count: JOURNEYS.length,
  },
  {
    value: "structure",
    label: "8-Step Structure",
    count: Object.keys(JOURNEY_SECTIONS).length,
  },
];

/**
 * Tabbed preview of permanent Member Spaces: official funding directories,
 * comparable Alumni Library journeys, and the shared 8-section template.
 */
export function MemberSpacesSection() {
  const [activeTab, setActiveTab] = useState<SpaceTab>("scholarships");

  const scholarshipsScreen = getScreenById("scholarships");
  const alumniScreen = getScreenById("alumni");
  const resourcesScreen = getScreenById("resources");

  const headerCopy =
    activeTab === "scholarships"
      ? {
          title: scholarshipsScreen.title,
          description: scholarshipsScreen.description,
        }
      : activeTab === "alumni"
        ? {
            title: alumniScreen.title,
            description: alumniScreen.description,
          }
        : {
            title: resourcesScreen.title,
            description:
              "Every journey in the Alumni Library follows the same eight structured sections so students can compare timelines, funding, and lessons side by side.",
          };

  return (
    <Section id="member-spaces">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Badge variant="neutral">
          <LockIcon className="h-3.5 w-3.5 text-brand" />
          <span>Preview of Member Spaces</span>
        </Badge>
        <Link
          href="/resources"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>Open Resources</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/alumni"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>Open Alumni Library</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/scholarships"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>Open Scholarships</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/community"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>Open Community</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/member-gate"
          className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-brand"
        >
          <span>How permanent access works</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      <SectionHeader
        title={headerCopy.title}
        description={headerCopy.description}
        action={
          <SegmentedTabs
            ariaLabel="Switch between Member Spaces previews"
            options={TAB_OPTIONS}
            value={activeTab}
            onChange={setActiveTab}
          />
        }
      />

      {activeTab === "scholarships" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SCHOLARSHIPS.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.name}
              scholarship={scholarship}
            />
          ))}
        </div>
      ) : null}

      {activeTab === "alumni" ? (
        <div className="grid gap-6 md:grid-cols-3">
          {JOURNEYS.map((journey) => (
            <JourneyCard key={journey.id} journey={journey} />
          ))}
        </div>
      ) : null}

      {activeTab === "structure" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(JOURNEY_SECTIONS).map(([key, label], index) => (
            <Card key={key} padding="md" interactive>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                Step {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                {label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Structured field inside every published alumni journey and
                comparison view.
              </p>
            </Card>
          ))}
        </div>
      ) : null}
    </Section>
  );
}

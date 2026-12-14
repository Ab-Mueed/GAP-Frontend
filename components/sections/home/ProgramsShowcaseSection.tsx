import Link from "next/link";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PROGRAMS } from "@/data/keigap";

/**
 * Curated 6-card programme grid ("A few places to begin") reusing ProgramCard.
 */
export function ProgramsShowcaseSection() {
  return (
    <Section id="programmes" className="pt-10 pb-10 sm:pt-14 sm:pb-12">
      <SectionHeader
        eyebrow="Explore what’s possible"
        title="A few places to begin"
        className="mb-4 sm:mb-4"
        action={
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand whitespace-nowrap"
          >
            <span>Explore all programs</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mb-6 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{PROGRAMS.length} curated starting points</span>
        <span>Illustrative selection · Confirm details with universities</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROGRAMS.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>
    </Section>
  );
}

import Link from "next/link";
import { SaveProgramButton } from "@/components/programs/SaveProgramButton";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/ui/Icons";
import { cn, getInitials } from "@/lib/utils";
import type { MonogramTone, Program } from "@/types/keigap";

interface ProgramCardProps {
  program: Program;
}

const MONOGRAM_STYLES: Record<MonogramTone, string> = {
  rose: "bg-[#f5ebeb] text-[#7b3b3f]",
  slate: "bg-[#edf1f5] text-[#2f4b66]",
  amber: "bg-[#f6f0dc] text-[#6d5924]",
  sage: "bg-[#eaf1ec] text-[#28533f]",
};

/**
 * Editorial university programme card shared across the homepage ("A few places to begin"),
 * programme search, programme overview, and saved shortlist views.
 */
export function ProgramCard({ program }: ProgramCardProps) {
  const overviewHref = `/programs/${program.id}`;
  const locationLabel = program.city
    ? `${program.city}, ${program.country}`
    : program.country;
  const monogramText = program.monogram ?? getInitials(program.university);
  const monogramStyle = MONOGRAM_STYLES[program.monogramTone ?? "sage"];

  return (
    <Card interactive padding="md">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-11 min-w-11 items-center justify-center rounded-lg px-2 font-serif text-base font-semibold tracking-tight",
              monogramStyle
            )}
          >
            {monogramText}
          </span>
          <SaveProgramButton
            programId={program.id}
            programName={`${program.name} at ${program.university}`}
          />
        </div>

        <p className="mt-3 text-xs text-muted">{program.university}</p>
        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-[1.0625rem]">
          <Link
            href={overviewHref}
            className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {program.name}
          </Link>
        </h3>
      </CardHeader>

      <CardContent className="mt-1.5">
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-muted/80" />
          <span>{locationLabel}</span>
        </p>
      </CardContent>

      <CardFooter>
        <span className="inline-flex items-center rounded-md bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-muted">
          {program.degree}
        </span>

        <a
          href={program.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit official ${program.university} website`}
          className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-muted transition-colors hover:text-brand"
        >
          <span>University website</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </CardFooter>
    </Card>
  );
}

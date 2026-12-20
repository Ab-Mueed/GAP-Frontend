"use client";

import { useMemo } from "react";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowRightIcon, BookmarkIcon } from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { PROGRAMS, ROUTES, getScreenById } from "@/data/keigap";
import { clearShortlist, useShortlistedProgramIds } from "@/lib/shortlist";

/**
 * Interactive shortlist manager for /saved.
 * Reuses ProgramCard, EmptyState, Button, and WelcomeTriggerButton.
 */
export function SavedProgramsView() {
  const savedScreen = getScreenById("saved");
  const savedIds = useShortlistedProgramIds();

  const savedPrograms = useMemo(
    () => PROGRAMS.filter((program) => savedIds.includes(program.id)),
    [savedIds]
  );

  const uniqueCountries = useMemo(
    () => Array.from(new Set(savedPrograms.map((program) => program.country))),
    [savedPrograms]
  );

  if (savedPrograms.length === 0) {
    return (
      <EmptyState
        icon={<BookmarkIcon className="h-5 w-5" />}
        title="No saved programmes yet"
        description="Bookmark illustrative starting points while browsing Programme search to compare countries, degrees, and official links in one place."
        action={
          <ButtonLink href={ROUTES.programs} variant="primary" size="md">
            <span>{savedScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-3 rounded-xl bg-surface-subtle px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
          <span className="font-semibold text-foreground">
            {savedPrograms.length}{" "}
            {savedPrograms.length === 1 ? "programme" : "programmes"} saved
          </span>
          {uniqueCountries.length > 0 ? (
            <span className="text-muted">
              Destinations: {uniqueCountries.join(", ")}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ButtonLink href={ROUTES.programs} variant="outline" size="sm">
            Add more programmes
          </ButtonLink>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearShortlist}
          >
            Clear shortlist
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {savedPrograms.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>

      <div className="rounded-2xl bg-surface-subtle p-7 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Ready for your next step?
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              Turn your shortlist into a plan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Confirm deadlines on each university website, then tell us about
              your intended degree and target countries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <WelcomeTriggerButton variant="primary" size="md">
              <span>Start your application</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </WelcomeTriggerButton>
            <ButtonLink href={ROUTES.programs} variant="outline" size="md">
              Explore programs
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

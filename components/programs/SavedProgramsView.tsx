"use client";

import { useMemo } from "react";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowRightIcon, BookmarkIcon } from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { PROGRAMS, getScreenById } from "@/data/keigap";
import { clearShortlist, useShortlistedProgramIds } from "@/lib/shortlist";

/**
 * Interactive shortlist manager for /saved.
 * Reuses ProgramCard, EmptyState, Badge, Button, and WelcomeTriggerButton.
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
          <ButtonLink href="/programs" variant="primary" size="md">
            <span>{savedScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="brand">
            {savedPrograms.length}{" "}
            {savedPrograms.length === 1 ? "programme" : "programmes"} saved
          </Badge>
          {uniqueCountries.length > 0 ? (
            <span className="text-xs text-muted sm:text-sm">
              Destinations: {uniqueCountries.join(", ")}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ButtonLink href="/programs" variant="outline" size="sm">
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

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {savedPrograms.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>

      <Card padding="lg" className="bg-brand-soft/45 border-brand-border">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Ready for your next step?
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
              Save your plans and prepare your membership application
            </h2>
            <p className="mt-1 text-sm text-muted">
              Confirm deadlines on each university website, then tell us about
              your intended degree and target countries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <WelcomeTriggerButton variant="primary" size="md">
              <span>Start your application</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
            <ButtonLink href="/#mentors" variant="outline" size="md">
              Ask a mentor
            </ButtonLink>
          </div>
        </div>
      </Card>
    </div>
  );
}

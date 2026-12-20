"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowRightIcon, BookOpenIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import { JOURNEY_SECTIONS, ROUTES, getScreenById } from "@/data/keigap";
import {
  deleteContribution,
  setActiveContributionId,
  useContributions,
  useSharedAttachments,
  type ContributionStatus,
  type JourneyContribution,
} from "@/lib/contributions";
import type { JourneySectionKey } from "@/types/keigap";

type StatusFilter = "all" | ContributionStatus;

const REVIEWER_CHECKLIST = [
  "Practical usefulness across the eight shared journey sections",
  "Removal of private identifiers such as phone numbers, addresses, and emails",
  "Confirmation of sharing rights for any redacted CV or statement templates",
] as const;

/**
 * Displays the member's saved contribution drafts, submitted entries,
 * reviewer feedback status, and quick actions to resume or start a journey.
 */
export function MyContributionsView() {
  const router = useRouter();
  const myJourneysScreen = getScreenById("my-journeys");
  const adminAlumniScreen = getScreenById("admin-alumni");

  const contributions = useContributions();
  const sharedAttachments = useSharedAttachments();
  const [filter, setFilter] = useState<StatusFilter>("all");

  const sectionKeys = Object.keys(JOURNEY_SECTIONS) as JourneySectionKey[];

  const filterOptions: TabOption<StatusFilter>[] = useMemo(
    () => [
      { value: "all", label: "All", count: contributions.length },
      {
        value: "Draft",
        label: "Drafts",
        count: contributions.filter((item) => item.status === "Draft").length,
      },
      {
        value: "In review",
        label: "In review",
        count: contributions.filter((item) => item.status === "In review")
          .length,
      },
    ],
    [contributions]
  );

  const visibleContributions = useMemo(() => {
    if (filter === "all") return contributions;
    return contributions.filter((item) => item.status === filter);
  }, [contributions, filter]);

  function handleResume(contribution: JourneyContribution) {
    setActiveContributionId(contribution.id);
    router.push(ROUTES.journeyEdit);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <SegmentedTabs
          ariaLabel="Filter contributions by status"
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <ButtonLink href={ROUTES.journeyFiles} variant="outline" size="sm">
            Attachments ({sharedAttachments.length})
          </ButtonLink>
          <ButtonLink href={ROUTES.journeyEdit} variant="primary" size="sm">
            <span>{myJourneysScreen.cta}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>
      </div>

      {visibleContributions.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {visibleContributions.map((item) => {
            const completedCount = sectionKeys.filter(
              (key) => item.sections[key].trim().length > 0
            ).length;

            const feedbackText =
              item.reviewerFeedback ??
              (item.status === "In review"
                ? "Awaiting reviewer check for usefulness, personal information redaction, and sharing rights."
                : "Saved as a draft in your browser. Complete your starting point and lessons to submit for review.");

            return (
              <Card key={item.id} interactive padding="lg">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={
                        item.status === "In review" ? "brand" : "neutral"
                      }
                    >
                      {item.status}
                    </Badge>
                    <span className="text-xs text-muted">
                      {completedCount} of {sectionKeys.length} sections ·{" "}
                      {item.attachments.length} files
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-muted">
                    {item.university || "University pending"} ·{" "}
                    {item.country || "Country pending"} · {item.degree}
                  </p>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="rounded-2xl border border-border bg-surface-subtle/60 p-3.5 text-xs leading-relaxed text-muted">
                    <p className="font-semibold uppercase tracking-wider text-brand">
                      Reviewer note
                    </p>
                    <p className="mt-1 text-foreground/85">{feedbackText}</p>
                  </div>
                </CardContent>

                <CardFooter className="flex-wrap">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => handleResume(item)}
                    >
                      <span>Continue editing</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Button>
                    <ButtonLink href={ROUTES.journeyFiles} variant="outline" size="sm">
                      Attachments
                    </ButtonLink>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteContribution(item.id)}
                  >
                    Remove
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<BookOpenIcon className="h-5 w-5" />}
          title={
            contributions.length === 0
              ? "No shared journeys yet"
              : "No contributions match this filter"
          }
          description={
            contributions.length === 0
              ? "Pass your experience forward using the shared eight-section template. Save drafts anytime before submitting for review."
              : "Switch back to All to inspect all of your drafts and submitted contributions."
          }
          action={
            contributions.length === 0 ? (
              <ButtonLink href={ROUTES.journeyEdit} variant="primary" size="md">
                <span>{myJourneysScreen.cta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setFilter("all")}
              >
                Show all contributions
              </Button>
            )
          }
        />
      )}

      <Card padding="lg" className="bg-surface-subtle/60">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Badge variant="neutral" className="mb-2.5">
              {adminAlumniScreen.name}
            </Badge>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              How contributions are reviewed
            </h2>
            <p className="mt-1 text-sm text-muted">
              {adminAlumniScreen.description}
            </p>
          </div>
          <ul className="space-y-2.5 md:max-w-lg">
            {REVIEWER_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-foreground/85"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AdminStatusPill } from "@/components/admin/AdminStatusPill";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { TextInput } from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  MapPinIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";
import { useAdminState } from "@/lib/admin";
import { cn } from "@/lib/utils";
import type { AdminApplicationStatus } from "@/types/keigap";

type StatusFilter = "all" | AdminApplicationStatus;

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All applications" },
  { id: "pending", label: "Pending review" },
  { id: "approved", label: "Approved" },
  { id: "revision", label: "Needs revision" },
];

/**
 * Filterable student application moderation queue for /admin.
 */
export function ApplicationQueueExplorer() {
  const queueScreen = getScreenById("admin-applications");
  const { applications } = useAdminState();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.institution.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [applications, filter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-surface-subtle p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter student applications by status"
          className="flex flex-wrap items-center gap-2"
        >
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filter === item.id
                  ? "border-brand-border bg-brand-soft text-brand"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="admin-app-search" className="sr-only">
            Search student applications
          </label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <TextInput
            id="admin-app-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, subject, or university"
            className="pl-10"
          />
        </div>
      </div>

      <p className="text-xs text-muted">
        Showing{" "}
        <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
        of {applications.length} student applications
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon className="h-5 w-5" />}
          title="No matching student applications"
          description="Try clearing the search query or switching the status filter."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => {
            const meetsThreshold = item.equivalentPercent >= 75;
            return (
              <Card key={item.id} padding="md" interactive>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <AdminStatusPill status={item.status} />
                    <span className="text-xs text-muted">
                      {item.submittedLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground">
                    {item.name}
                  </h2>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPinIcon className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCapIcon className="h-3.5 w-3.5 text-brand" />
                      {item.degree} · {item.subject}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="mt-4 space-y-3">
                  <dl className="grid grid-cols-2 gap-3 rounded-xl bg-surface-subtle p-3.5 text-xs">
                    <div>
                      <dt className="text-muted">Institution</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {item.institution}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Verified equivalent</dt>
                      <dd
                        className={cn(
                          "mt-0.5 font-semibold",
                          meetsThreshold ? "text-brand" : "text-red-700"
                        )}
                      >
                        {item.equivalentPercent}% ({item.score})
                      </dd>
                    </div>
                  </dl>

                  {item.reviewerNote ? (
                    <p className="text-xs leading-relaxed text-muted">
                      <span className="font-semibold text-foreground">
                        Reviewer note:{" "}
                      </span>
                      {item.reviewerNote}
                    </p>
                  ) : null}
                </CardContent>

                <CardFooter>
                  <span className="text-xs text-muted">
                    Targets: {item.countries.join(", ")}
                  </span>
                  <ButtonLink
                    href={ROUTES.admin.application(item.id)}
                    variant="outline"
                    size="sm"
                  >
                    <span>{queueScreen.cta}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </ButtonLink>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

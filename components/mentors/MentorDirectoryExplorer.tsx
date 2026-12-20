"use client";

import { useMemo, useState } from "react";
import { MentorCard } from "@/components/cards/MentorCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SelectInput } from "@/components/ui/FormField";
import { CloseIcon, PlusIcon, UsersIcon } from "@/components/ui/Icons";
import { FIELD_LABELS, MENTORS, ROUTES } from "@/data/keigap";
import { cn } from "@/lib/utils";

type RoleTab = "volunteers" | "all";

/**
 * Interactive mentor directory explorer for /member/mentors matching
 * the revamped Mentors UI (role pills, Become a mentor CTA, sage Country/University filter bar).
 */
export function MentorDirectoryExplorer() {
  const [roleTab, setRoleTab] = useState<RoleTab>("volunteers");
  const [country, setCountry] = useState("all");
  const [university, setUniversity] = useState("all");

  const countries = useMemo(
    () => Array.from(new Set(MENTORS.map((item) => item.country))).sort(),
    []
  );

  const universities = useMemo(
    () => Array.from(new Set(MENTORS.map((item) => item.university))).sort(),
    []
  );

  const filteredMentors = useMemo(() => {
    return MENTORS.filter((mentor) => {
      if (
        roleTab === "volunteers" &&
        (mentor.role ?? "Volunteer mentor") !== "Volunteer mentor"
      ) {
        return false;
      }
      if (country !== "all" && mentor.country !== country) return false;
      if (university !== "all" && mentor.university !== university) return false;
      return true;
    });
  }, [roleTab, country, university]);

  const hasActiveFilters =
    roleTab !== "volunteers" || country !== "all" || university !== "all";

  function handleClearFilters() {
    setRoleTab("volunteers");
    setCountry("all");
    setUniversity("all");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter directory by mentor role"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "volunteers"}
            onClick={() => setRoleTab("volunteers")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              roleTab === "volunteers"
                ? "border-brand-border bg-brand-soft text-brand"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
            )}
          >
            Volunteer mentors
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "all"}
            onClick={() => setRoleTab("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              roleTab === "all"
                ? "border-brand-border bg-brand-soft text-brand"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
            )}
          >
            All members
          </button>
        </div>

        <ButtonLink href={ROUTES.mentors.apply} variant="primary" size="md">
          <span>Become a mentor</span>
          <PlusIcon className="h-4 w-4 shrink-0" />
        </ButtonLink>
      </div>

      <div className="rounded-xl bg-surface-subtle p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <div>
            <label
              htmlFor="mentor-country-filter"
              className="mb-1.5 block text-xs font-medium text-muted"
            >
              {FIELD_LABELS.country}
            </label>
            <SelectInput
              id="mentor-country-filter"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            >
              <option value="all">All countries</option>
              {countries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>

          <div>
            <label
              htmlFor="mentor-university-filter"
              className="mb-1.5 block text-xs font-medium text-muted"
            >
              {FIELD_LABELS.university}
            </label>
            <SelectInput
              id="mentor-university-filter"
              value={university}
              onChange={(event) => setUniversity(event.target.value)}
            >
              <option value="all">All universities</option>
              {universities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>

          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={handleClearFilters}
            className="inline-flex h-10.5 items-center gap-1.5 px-2 text-xs font-medium text-muted transition-colors hover:text-foreground disabled:opacity-45 cursor-pointer disabled:cursor-default whitespace-nowrap"
          >
            <span>Clear filters</span>
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="text-xs text-muted">
        {filteredMentors.length}{" "}
        {filteredMentors.length === 1 ? "mentor found" : "mentors found"}
      </p>

      {filteredMentors.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<UsersIcon className="h-5 w-5" />}
          title="No mentors match those filters"
          description="Try clearing your country or university filter, or switch to All members."
          action={
            <Button
              type="button"
              variant="secondary"
              onClick={handleClearFilters}
            >
              Clear filters
            </Button>
          }
        />
      )}
    </div>
  );
}

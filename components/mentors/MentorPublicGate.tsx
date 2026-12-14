"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  PlusIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import {
  getContinueHref,
  getReviewState,
  useApplicationDraft,
} from "@/lib/application";
import { useSampleSession } from "@/lib/session";

/**
 * Public /mentors view:
 * - Redirects approved Permanent members straight to /member/mentors.
 * - Shows a two-card mentor sign-up & membership access notice to visitors and applicants.
 */
export function MentorPublicGate() {
  const router = useRouter();
  const session = useSampleSession();
  const draft = useApplicationDraft();
  const reviewState = getReviewState(draft, session?.tier);

  useEffect(() => {
    if (reviewState === "approved") {
      router.replace(ROUTES.member.mentors);
    }
  }, [reviewState, router]);

  if (reviewState === "approved") {
    return (
      <div className="max-w-xl rounded-2xl bg-surface-subtle p-7 sm:p-10">
        <p className="text-sm text-muted">
          Redirecting you to the member mentor directory...
        </p>
        <div className="mt-4">
          <ButtonLink href={ROUTES.member.mentors} variant="primary" size="md">
            <span>Open Mentor directory</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    );
  }

  const membershipAction =
    reviewState === "under-review"
      ? { label: "Check application status", href: ROUTES.membership.status }
      : reviewState === "draft"
        ? {
            label: "Continue your application",
            href: getContinueHref(draft?.completedSteps ?? []),
          }
        : { label: "Start your application", href: ROUTES.membership.application };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl bg-surface-subtle p-7 sm:p-10 lg:col-span-7">
        <UsersIcon className="h-6 w-6 text-brand/80" />

        <h2 className="mt-5 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-[1.875rem] sm:leading-[1.2]">
          Volunteer as a mentor for the next cohort.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
          Studying or working abroad after growing up in Kashmir? Share your
          academic background, country experience, and availability to guide
          applicants through shortlisting and preparation.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <ButtonLink href={ROUTES.mentors.apply} variant="primary" size="lg">
            <span>Become a mentor</span>
            <PlusIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>

          <Link
            href={ROUTES.programs}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-brand"
          >
            <span>Explore programs</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 sm:p-9 lg:col-span-5">
        <div>
          <GraduationCapIcon className="h-6 w-6 text-brand/80" />
          <h2 className="mt-5 font-serif text-2xl font-normal tracking-tight text-foreground">
            Looking for a mentor?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Browsing the mentor directory and messaging members unlocks once
            your permanent membership application is approved.
          </p>
        </div>

        <div className="mt-7 flex flex-col items-start gap-3">
          <ButtonLink href={membershipAction.href} variant="outline" size="md">
            <span>{membershipAction.label}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>
          <Link
            href={ROUTES.signin}
            className="text-xs font-medium text-muted transition-colors hover:text-brand"
          >
            Already applied? Sign in to check status →
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import { getContinueHref, useApplicationDraft } from "@/lib/application";
import { clearSession } from "@/lib/session";
import type { SampleAccount } from "@/types/keigap";

interface ActiveSessionCardProps {
  session: SampleAccount;
}

/**
 * Shared signed-in session summary card reused on /signin and /signup.
 */
export function ActiveSessionCard({ session }: ActiveSessionCardProps) {
  const draft = useApplicationDraft();
  const isAdmin = session.tier === "Administrator";
  const isMember = session.tier === "Permanent member";

  const primaryHref = isAdmin
    ? ROUTES.admin.root
    : isMember
      ? ROUTES.scholarships
      : draft
        ? getContinueHref(draft.completedSteps)
        : ROUTES.membership.application;

  const primaryLabel = isAdmin
    ? "Open Admin console"
    : isMember
      ? "Explore member spaces"
      : draft
        ? "Continue application"
        : "Start application";

  return (
    <Card
      padding="lg"
      className="w-full max-w-xl rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-28px_rgba(20,27,24,0.12)] lg:ml-auto"
    >
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="brand">{session.tier}</Badge>
          <span className="text-xs text-muted">{session.location}</span>
        </div>
        <h2 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
          Signed in as {session.name}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {session.summary}
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-brand-border bg-brand-soft/60 p-4">
          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <div className="text-xs leading-relaxed text-foreground/85">
            <p className="font-semibold text-foreground">
              Active account: {session.email}
            </p>
            <p className="mt-1 text-muted">
              {isAdmin
                ? "Administrator queues for student applications, alumni contributions, mentors, and access control are unlocked."
                : isMember
                  ? "Your permanent membership spaces, scholarships, and mentor directory are unlocked."
                  : "You can resume your membership application or explore public programmes anytime."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href={primaryHref} variant="primary" size="md">
            <span>{primaryLabel}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>
          <ButtonLink href={ROUTES.programs} variant="outline" size="md">
            Browse programs
          </ButtonLink>
        </div>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">
          Session saved locally in your browser
        </span>
        <Button type="button" variant="ghost" size="sm" onClick={clearSession}>
          Sign out
        </Button>
      </CardFooter>
    </Card>
  );
}

"use client";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon, CheckCircleIcon, LockIcon } from "@/components/ui/Icons";
import { useSampleSession } from "@/lib/session";

/**
 * Client banner for the membership application screens. Tells approved
 * members they need not apply, and nudges visitors to sign in.
 */
export function ApplicationStatusBanner() {
  const session = useSampleSession();

  if (session?.tier === "Permanent member") {
    return (
      <Card
        padding="lg"
        className="border-brand-border bg-brand-soft/65 shadow-xs"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
              <CheckCircleIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">Approved · {session.tier}</Badge>
                <span className="text-xs text-muted">{session.name}</span>
              </div>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                You are already a permanent member
              </h2>
              <p className="mt-1 text-sm text-muted">
                There is no need to apply again. You can still look through
                the application steps below.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <ButtonLink href="/#member-spaces" variant="primary" size="md">
              <span>Open Member Spaces</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="lg" className="border-border bg-surface shadow-xs">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-subtle text-brand">
            <LockIcon className="h-5 w-5" />
          </span>
          <div>
            <Badge variant="neutral">
              {session
                ? `Signed in · ${session.tier}`
                : "Temporary membership"}
            </Badge>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
              {session
                ? `Welcome back, ${session.name.split(" ")[0]}`
                : "You can start without an account"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Your answers are saved in this browser as you go. Member Spaces
              unlock after your full application is approved.
            </p>
          </div>
        </div>

        {session ? null : (
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <ButtonLink href="/signin" variant="outline" size="md">
              Sign in
            </ButtonLink>
          </div>
        )}
      </div>
    </Card>
  );
}

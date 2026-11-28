"use client";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { getScreenById } from "@/data/keigap";
import { useSampleSession } from "@/lib/session";

/**
 * Client status banner reflecting the visitor's active prototype session
 * against permanent Member Spaces eligibility.
 */
export function MemberGateStatusBanner() {
  const gateScreen = getScreenById("member-gate");
  const session = useSampleSession();
  const isPermanent = session?.tier === "Permanent member";

  if (isPermanent && session) {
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
                Permanent member spaces are unlocked
              </h2>
              <p className="mt-1 text-sm text-muted">
                You can browse Scholarships, compare Alumni Library journeys,
                and preview direct mentor conversations.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <ButtonLink href="/#member-spaces" variant="primary" size="md">
              <span>Open Member Spaces</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/mentors" variant="outline" size="md">
              Message a mentor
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
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-brand border border-border">
            <LockIcon className="h-5 w-5" />
          </span>
          <div>
            <Badge variant="neutral">
              {session ? `Signed in · ${session.tier}` : "Public visitor access"}
            </Badge>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
              {session
                ? "Complete your membership application to unlock Member Spaces"
                : "Sign in as a sample member or start your application"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Approval requires verified academic results of at least 75%, a
              written questionnaire, and supporting transcripts.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <WelcomeTriggerButton variant="primary" size="md">
            <span>{gateScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </WelcomeTriggerButton>
          <ButtonLink href="/signin" variant="outline" size="md">
            {session ? "Switch sample account" : "Sign in"}
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}

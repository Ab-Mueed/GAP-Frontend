"use client";

import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { SAMPLE_ACCOUNTS, getScreenById } from "@/data/keigap";
import { saveSession, useSampleSession } from "@/lib/session";

interface MemberSpaceGateProps {
  spaceName: string;
  children: ReactNode;
}

const UNLOCK_STEPS = [
  "Create a temporary membership account and share your study plans",
  "Provide academic details (minimum 75% verified academic percentage)",
  "Complete the written questionnaire and upload supporting transcripts",
] as const;

/**
 * Reusable gate wrapper for Member Spaces routes (/scholarships, /resources, etc.).
 * Renders children when signed in as a Permanent member, or shows the Membership Access Gate
 * with a one-click sample Permanent member preview option.
 */
export function MemberSpaceGate({ spaceName, children }: MemberSpaceGateProps) {
  const gateScreen = getScreenById("member-gate");
  const session = useSampleSession();
  const isPermanentMember = session?.tier === "Permanent member";

  if (isPermanentMember) {
    return <>{children}</>;
  }

  const permanentSampleAccount =
    SAMPLE_ACCOUNTS.find((account) => account.tier === "Permanent member") ??
    SAMPLE_ACCOUNTS[0];

  return (
    <Card
      padding="lg"
      className="mx-auto max-w-3xl border-brand-border/80 shadow-[0_24px_60px_-28px_rgba(20,27,24,0.14)]"
    >
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="neutral">
            <LockIcon className="h-3.5 w-3.5 text-brand" />
            <span>{gateScreen.name} · {spaceName}</span>
          </Badge>
          {session ? (
            <Badge variant="brand">Signed in · {session.tier}</Badge>
          ) : null}
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {gateScreen.title}
        </h2>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {gateScreen.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-2xl border border-border bg-background p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            How permanent access unlocks
          </p>
          <ul className="mt-3 space-y-2.5">
            {UNLOCK_STEPS.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 text-sm text-foreground/85"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-soft/60 p-4 text-xs leading-relaxed text-foreground/85">
          <span className="font-semibold text-brand">Prototype preview:</span>{" "}
          Want to inspect {spaceName} right away? Continue with the sample{" "}
          <span className="font-semibold">{permanentSampleAccount.name}</span>{" "}
          ({permanentSampleAccount.tier}) account, or start your own temporary
          application.
        </div>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <WelcomeTriggerButton variant="primary" size="md">
            <span>{gateScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </WelcomeTriggerButton>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => saveSession(permanentSampleAccount)}
          >
            Preview as sample member
          </Button>
        </div>

        <ButtonLink href="/member-gate" variant="ghost" size="sm">
          Access details
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}

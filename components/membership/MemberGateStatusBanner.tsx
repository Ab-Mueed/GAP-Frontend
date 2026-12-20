"use client";

import { MembershipBannerCard } from "@/components/membership/MembershipBannerCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { ROUTES, getScreenById } from "@/data/keigap";
import { useSampleSession } from "@/lib/session";

/**
 * Client status banner reflecting the visitor's active session
 * against permanent Member Spaces eligibility.
 */
export function MemberGateStatusBanner() {
  const gateScreen = getScreenById("member-gate");
  const session = useSampleSession();
  const isPermanent = session?.tier === "Permanent member";

  if (isPermanent && session) {
    return (
      <MembershipBannerCard
        tone="subtle"
        icon={<CheckCircleIcon className="h-5 w-5" />}
        eyebrow={
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">Approved · {session.tier}</Badge>
            <span className="text-xs text-muted">{session.name}</span>
          </div>
        }
        title="Permanent member spaces are unlocked"
        description="You can browse Scholarships, compare Alumni Library journeys, and preview direct mentor conversations."
        actions={
          <>
            <ButtonLink href={ROUTES.resources} variant="primary" size="md">
              <span>Open Resources</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.scholarships} variant="outline" size="md">
              Scholarships
            </ButtonLink>
          </>
        }
      />
    );
  }

  return (
    <MembershipBannerCard
      tone="default"
      icon={<LockIcon className="h-5 w-5" />}
      eyebrow={
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          {session ? `Signed in · ${session.tier}` : "Public visitor access"}
        </p>
      }
      title={
        session
          ? "Complete your membership application to unlock Member Spaces"
          : "Sign in or start your application"
      }
      description="Approval requires verified academic results of at least 75%, a written questionnaire, and supporting transcripts."
      actions={
        <>
          <WelcomeTriggerButton variant="primary" size="md">
            <span>{gateScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </WelcomeTriggerButton>
          <ButtonLink href={ROUTES.signin} variant="outline" size="md">
            {session ? "Switch account" : "Sign in"}
          </ButtonLink>
        </>
      }
    />
  );
}

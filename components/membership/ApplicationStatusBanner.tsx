"use client";

import { MembershipBannerCard } from "@/components/membership/MembershipBannerCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, CheckCircleIcon, LockIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import { useSampleSession } from "@/lib/session";

/**
 * Client banner for the membership application screens. Tells approved
 * members they need not apply, and nudges visitors to sign in.
 */
export function ApplicationStatusBanner() {
  const session = useSampleSession();

  if (session?.tier === "Permanent member") {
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
        title="You are already a permanent member"
        description="There is no need to apply again. You can still look through the application steps below."
        actions={
          <ButtonLink href={ROUTES.scholarships} variant="primary" size="md">
            <span>Explore Scholarships</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>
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
          {session ? `Signed in · ${session.tier}` : "Temporary membership"}
        </p>
      }
      title={
        session
          ? `Welcome back, ${session.name.split(" ")[0]}`
          : "You can start without an account"
      }
      description="Your answers are saved in this browser as you go. Member Spaces unlock after your full application is approved."
      actions={
        session ? null : (
          <ButtonLink href={ROUTES.signin} variant="outline" size="md">
            Sign in
          </ButtonLink>
        )
      }
    />
  );
}

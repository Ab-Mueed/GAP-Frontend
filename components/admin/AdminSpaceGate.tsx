"use client";

import type { ReactNode } from "react";
import { AdminSubNav } from "@/components/admin/AdminSubNav";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/ui/Icons";
import { ROUTES, SAMPLE_ACCOUNTS } from "@/data/keigap";
import { saveSession, useSampleSession } from "@/lib/session";

interface AdminSpaceGateProps {
  children: ReactNode;
  showSubNav?: boolean;
}

/**
 * Role guard for /admin/* routes. Only renders administration workspaces when
 * signed in as an Administrator; otherwise shows a sage editorial gate banner
 * with one-click sample Administrator switching.
 */
export function AdminSpaceGate({
  children,
  showSubNav = true,
}: AdminSpaceGateProps) {
  const session = useSampleSession();
  const adminAccount = SAMPLE_ACCOUNTS.find(
    (account) => account.tier === "Administrator"
  );

  if (session?.tier !== "Administrator") {
    return (
      <div className="max-w-2xl rounded-2xl bg-surface-subtle p-7 sm:p-10">
        <ShieldCheckIcon className="h-6 w-6 text-brand/85" />

        <h2 className="mt-5 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-[1.875rem] sm:leading-[1.2]">
          Administrator access is required.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
          Student applications, alumni review queues, volunteer mentor approvals,
          and access controls are reserved for signed-in keigap administrators.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {adminAccount ? (
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => saveSession(adminAccount)}
            >
              <span>Preview as sample administrator</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </Button>
          ) : null}
          <ButtonLink href={ROUTES.signin} variant="outline" size="lg">
            Sign in
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div>
      {showSubNav ? <AdminSubNav /> : null}
      {children}
    </div>
  );
}

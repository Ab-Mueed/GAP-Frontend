"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  ArrowUpRightIcon,
  BookmarkIcon,
  MessageCircleIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { ROUTES } from "@/data/keigap";
import { clearSession, useSampleSession } from "@/lib/session";
import { useShortlistedProgramIds } from "@/lib/shortlist";
import { cn } from "@/lib/utils";

interface HeaderActionsProps {
  orientation?: "horizontal" | "vertical";
  onAction?: () => void;
}

/**
 * Shared auth, shortlist, messages, and "Apply to join" actions reused in
 * SiteHeader and MobileNav.
 */
export function HeaderActions({
  orientation = "horizontal",
  onAction,
}: HeaderActionsProps) {
  const session = useSampleSession();
  const savedIds = useShortlistedProgramIds();
  const isVertical = orientation === "vertical";

  const utilityIcons = (
    <>
      <Link
        href="/saved"
        onClick={onAction}
        aria-label={`Saved programmes (${savedIds.length})`}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
      >
        <BookmarkIcon filled={savedIds.length > 0} className="h-4 w-4" />
        {savedIds.length > 0 ? (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-brand"
          />
        ) : null}
      </Link>
      <Link
        href={ROUTES.messages}
        onClick={onAction}
        aria-label="Private messages"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
      >
        <MessageCircleIcon className="h-4 w-4" />
      </Link>
    </>
  );

  if (session) {
    const isAdmin = session.tier === "Administrator";
    const tierShortLabel = isAdmin
      ? "Admin"
      : session.tier === "Permanent member"
        ? "Member"
        : "Applicant";

    return (
      <div
        className={cn(
          "flex gap-2",
          isVertical ? "flex-col" : "items-center"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <ButtonLink
            href={isAdmin ? ROUTES.admin.root : ROUTES.signin}
            variant="ghost"
            size="sm"
            onClick={onAction}
            className="px-2"
          >
            <span className="truncate font-medium text-foreground">
              {session.name}
            </span>
            <Badge variant="brand" className="px-2 py-0.5 text-[10px]">
              {tierShortLabel}
            </Badge>
          </ButtonLink>
          <div className="flex items-center gap-0.5">{utilityIcons}</div>
        </div>
        {isAdmin ? (
          <ButtonLink
            href={ROUTES.admin.root}
            variant="outline"
            size="sm"
            onClick={onAction}
          >
            Admin
          </ButtonLink>
        ) : null}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            clearSession();
            onAction?.();
          }}
        >
          Sign out
        </Button>
      </div>
    );
  }

  if (isVertical) {
    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <ButtonLink href="/signin" variant="outline" size="sm" onClick={onAction}>
            Sign in
          </ButtonLink>
          <div className="flex items-center gap-1">{utilityIcons}</div>
        </div>
        <WelcomeTriggerButton
          variant="primary"
          size="md"
          onBeforeOpen={onAction}
          className="w-full"
        >
          <span>Apply to join</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </WelcomeTriggerButton>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/signin"
        onClick={onAction}
        className="px-2.5 py-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground whitespace-nowrap"
      >
        Sign in
      </Link>
      {utilityIcons}
      <WelcomeTriggerButton
        variant="primary"
        size="sm"
        onBeforeOpen={onAction}
        className="ml-1 h-9 px-3.5 text-xs sm:text-[13px]"
      >
        <span>Apply to join</span>
        <ArrowUpRightIcon className="h-3.5 w-3.5" />
      </WelcomeTriggerButton>
    </div>
  );
}

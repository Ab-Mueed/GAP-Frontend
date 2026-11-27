"use client";

import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { clearSession, useSampleSession } from "@/lib/session";
import { cn } from "@/lib/utils";

interface HeaderActionsProps {
  orientation?: "horizontal" | "vertical";
  onAction?: () => void;
}

/**
 * Shared auth/CTA action group reused across desktop SiteHeader and MobileNav.
 */
export function HeaderActions({
  orientation = "horizontal",
  onAction,
}: HeaderActionsProps) {
  const session = useSampleSession();
  const isVertical = orientation === "vertical";

  if (session) {
    return (
      <div
        className={cn(
          "flex gap-2.5",
          isVertical ? "flex-col" : "items-center"
        )}
      >
        <ButtonLink
          href="/signin"
          variant="ghost"
          size={isVertical ? "md" : "sm"}
          onClick={onAction}
          className={cn(isVertical && "justify-between")}
        >
          <span className="truncate font-medium text-foreground">
            {session.name}
          </span>
          <Badge variant="brand" className="px-2 py-0.5 text-[10px]">
            {session.tier === "Permanent member" ? "Member" : "Applicant"}
          </Badge>
        </ButtonLink>
        <Button
          type="button"
          variant="outline"
          size={isVertical ? "md" : "sm"}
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

  return (
    <div
      className={cn(
        "flex gap-2.5",
        isVertical ? "flex-col" : "items-center"
      )}
    >
      <ButtonLink
        href="/signin"
        variant={isVertical ? "outline" : "ghost"}
        size={isVertical ? "md" : "sm"}
        onClick={onAction}
      >
        Sign in
      </ButtonLink>
      <WelcomeTriggerButton
        variant="primary"
        size={isVertical ? "md" : "sm"}
        onBeforeOpen={onAction}
      >
        {isVertical ? "Start your application" : "Start application"}
      </WelcomeTriggerButton>
    </div>
  );
}

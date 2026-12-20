"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import { useSampleSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/keigap";

interface MobileNavProps {
  items: readonly NavItem[];
}

/**
 * Lightweight client island for mobile/tablet navigation drawer toggling.
 */
export function MobileNav({ items }: MobileNavProps) {
  const pathname = usePathname();
  const session = useSampleSession();
  const isPermanentMember = session?.tier === "Permanent member";
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-surface-subtle cursor-pointer"
      >
        {open ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <MenuIcon className="h-5 w-5" />
        )}
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-full border-b border-border bg-surface/98 px-4 py-5 shadow-lg backdrop-blur-md">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {items.map((item) => {
              const isMentorLink = item.href === ROUTES.mentors.public;
              const resolvedHref =
                isMentorLink && isPermanentMember
                  ? ROUTES.member.mentors
                  : item.href;

              const isActive = isMentorLink
                ? pathname.startsWith("/mentors") ||
                  pathname.startsWith("/member/mentors")
                : item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={resolvedHref}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-soft text-brand"
                      : "text-foreground hover:bg-surface-subtle hover:text-brand"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            <HeaderActions
              orientation="vertical"
              onAction={() => setOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import type { NavItem } from "@/types/keigap";

interface MobileNavProps {
  items: readonly NavItem[];
}

/**
 * Lightweight client island for mobile navigation drawer toggling.
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-subtle"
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
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <ButtonLink
              href="#membership-cta"
              variant="outline"
              size="md"
              onClick={() => setOpen(false)}
            >
              Sign in
            </ButtonLink>
            <WelcomeTriggerButton
              variant="primary"
              size="md"
              onBeforeOpen={() => setOpen(false)}
            >
              Start your application
            </WelcomeTriggerButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}

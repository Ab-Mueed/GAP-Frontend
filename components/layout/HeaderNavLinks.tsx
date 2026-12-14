"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/keigap";

interface HeaderNavLinksProps {
  items: readonly NavItem[];
}

/**
 * Desktop navigation links with active bottom underline indicator.
 */
export function HeaderNavLinks({ items }: HeaderNavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
      {items.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative px-3.5 py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            <span>{item.label}</span>
            {isActive ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-3.5 -bottom-[17px] h-0.5 rounded-full bg-brand"
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

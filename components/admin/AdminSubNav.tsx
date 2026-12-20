"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/data/keigap";
import { useAdminState } from "@/lib/admin";
import { cn } from "@/lib/utils";

/**
 * Shared sub-navigation bar linking all /admin moderation sections with live
 * pending counts.
 */
export function AdminSubNav() {
  const pathname = usePathname();
  const { applications, alumni, mentors, accessList } = useAdminState();

  const pendingApps = applications.filter((a) => a.status === "pending").length;
  const pendingAlumni = alumni.filter((a) => a.status === "pending").length;
  const pendingMentors = mentors.filter((m) => m.status === "pending").length;

  const tabs = [
    {
      label: "Student applications",
      href: ROUTES.admin.root,
      count: pendingApps,
      isActive:
        pathname === ROUTES.admin.root ||
        pathname.startsWith("/admin/applications"),
    },
    {
      label: "Alumni review",
      href: ROUTES.admin.alumni,
      count: pendingAlumni,
      isActive: pathname.startsWith(ROUTES.admin.alumni),
    },
    {
      label: "Mentor applications",
      href: ROUTES.admin.mentors,
      count: pendingMentors,
      isActive: pathname.startsWith(ROUTES.admin.mentors),
    },
    {
      label: "Administrator access",
      href: ROUTES.admin.access,
      count: accessList.length,
      isActive: pathname.startsWith(ROUTES.admin.access),
    },
  ];

  return (
    <nav
      aria-label="Administration sections"
      className="mb-8 flex flex-wrap items-center gap-2 border-b border-border pb-5"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
            tab.isActive
              ? "border-brand-border bg-brand-soft text-brand"
              : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          )}
        >
          <span>{tab.label}</span>
          <span
            className={cn(
              "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold",
              tab.isActive
                ? "bg-brand text-white"
                : "bg-surface-subtle text-muted"
            )}
          >
            {tab.count}
          </span>
        </Link>
      ))}
    </nav>
  );
}

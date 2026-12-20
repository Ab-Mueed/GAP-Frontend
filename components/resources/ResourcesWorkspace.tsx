import Link from "next/link";
import { AlumniLibraryPreview } from "@/components/resources/AlumniLibraryPreview";
import { JourneyComparisonTable } from "@/components/resources/JourneyComparisonTable";
import { PreparationChecklist } from "@/components/resources/PreparationChecklist";
import { Card } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
} from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const RESOURCE_MODULES = [
  {
    screenId: "guide",
    href: ROUTES.guide,
    ctaLabel: "Open checklist",
    icon: <CheckCircleIcon className="h-4 w-4" />,
  },
  {
    screenId: "alumni",
    href: ROUTES.alumni,
    ctaLabel: "Browse journeys",
    icon: <BookOpenIcon className="h-4 w-4" />,
  },
  {
    screenId: "compare",
    href: ROUTES.compare,
    ctaLabel: "Compare journeys",
    icon: <CompassIcon className="h-4 w-4" />,
  },
  {
    screenId: "scholarships",
    href: ROUTES.scholarships,
    ctaLabel: "Open Scholarships",
    icon: <AwardIcon className="h-4 w-4" />,
  },
] as const;

/**
 * Permanent member Resources workspace combining quick links,
 * the 8-step PreparationChecklist, AlumniLibraryPreview, and JourneyComparisonTable.
 */
export function ResourcesWorkspace() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RESOURCE_MODULES.map(({ screenId, href, ctaLabel, icon }) => {
          const screen = getScreenById(screenId);
          return (
            <Link
              key={screen.id}
              href={href}
              className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Card interactive padding="md" className="h-full rounded-2xl">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {icon}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                    {screen.group}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-lg font-normal tracking-tight text-foreground group-hover:text-brand">
                  {screen.name}
                </h2>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">
                  {screen.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand">
                  <span>{ctaLabel}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <PreparationChecklist />
      <AlumniLibraryPreview />
      <JourneyComparisonTable />
    </div>
  );
}

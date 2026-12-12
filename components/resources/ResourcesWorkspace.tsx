import Link from "next/link";
import { AlumniLibraryPreview } from "@/components/resources/AlumniLibraryPreview";
import { JourneyComparisonTable } from "@/components/resources/JourneyComparisonTable";
import { PreparationChecklist } from "@/components/resources/PreparationChecklist";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
} from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";

const RESOURCE_MODULES = [
  {
    screenId: "guide",
    href: "#preparation-checklist",
    ctaLabel: "Open checklist",
    icon: <CheckCircleIcon className="h-4 w-4" />,
  },
  {
    screenId: "alumni",
    href: "#alumni-library",
    ctaLabel: "Browse journeys",
    icon: <BookOpenIcon className="h-4 w-4" />,
  },
  {
    screenId: "compare",
    href: "#compare-journeys",
    ctaLabel: "Compare journeys",
    icon: <CompassIcon className="h-4 w-4" />,
  },
  {
    screenId: "scholarships",
    href: "/scholarships",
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
              <Card interactive padding="md" className="h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    {icon}
                  </span>
                  <Badge variant="neutral">{screen.group}</Badge>
                </div>
                <h2 className="mt-3 text-base font-semibold tracking-tight text-foreground group-hover:text-brand">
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

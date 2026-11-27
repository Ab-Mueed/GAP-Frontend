import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { GraduationCapIcon, MapPinIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { Mentor } from "@/types/keigap";

interface MentorCardProps {
  mentor: Mentor;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Reusable mentor directory card displaying academic background,
 * mentoring capacity, and sample profile context.
 */
export function MentorCard({ mentor }: MentorCardProps) {
  const isAtCapacity = mentor.capacity >= mentor.max;
  const slotsAvailable = Math.max(0, mentor.max - mentor.capacity);

  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand ring-1 ring-brand-border"
            >
              {getInitials(mentor.name)}
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                {mentor.name}
              </h3>
              <p className="text-xs font-medium text-muted">
                {mentor.degree} · {mentor.subject}
              </p>
            </div>
          </div>
          <Badge variant={isAtCapacity ? "outline" : "brand"}>
            {isAtCapacity
              ? "Full"
              : `${slotsAvailable} ${slotsAvailable === 1 ? "slot" : "slots"} open`}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="space-y-1.5 text-sm text-muted">
          <p className="flex items-center gap-2 font-medium text-foreground/90">
            <GraduationCapIcon className="h-4 w-4 shrink-0 text-brand" />
            <span>{mentor.university}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 shrink-0 text-muted" />
            <span>{mentor.country}</span>
          </p>
        </div>

        <p className="text-sm leading-relaxed text-muted">{mentor.bio}</p>
      </CardContent>

      <CardFooter>
        <div className="flex w-full items-center justify-between gap-3">
          <span className="text-xs text-muted">
            Cohort capacity: {mentor.capacity}/{mentor.max}
          </span>
          <div
            aria-label={`${mentor.capacity} of ${mentor.max} cohort places filled`}
            className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-subtle"
          >
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isAtCapacity ? "bg-muted" : "bg-brand"
              )}
              style={{
                width: `${Math.min(100, Math.round((mentor.capacity / mentor.max) * 100))}%`,
              }}
            />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

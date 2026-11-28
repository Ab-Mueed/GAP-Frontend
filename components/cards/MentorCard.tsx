import Link from "next/link";
import { MentorCapacityMeter } from "@/components/mentors/MentorCapacityMeter";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { getInitials } from "@/lib/utils";
import type { Mentor } from "@/types/keigap";

interface MentorCardProps {
  mentor: Mentor;
}

/**
 * Reusable mentor directory card displaying academic background,
 * mentoring capacity, and link to the mentor's profile page.
 */
export function MentorCard({ mentor }: MentorCardProps) {
  const isAtCapacity = mentor.capacity >= mentor.max;
  const slotsAvailable = Math.max(0, mentor.max - mentor.capacity);
  const profileHref = `/mentors/${mentor.id}`;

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
                <Link
                  href={profileHref}
                  className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {mentor.name}
                </Link>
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
        <MentorCapacityMeter
          capacity={mentor.capacity}
          max={mentor.max}
          label={`${mentor.capacity}/${mentor.max} places`}
          barWidthClass="w-16"
        />
        <Link
          href={profileHref}
          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>View profile</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}

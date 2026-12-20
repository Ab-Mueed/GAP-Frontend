import Link from "next/link";
import { SayHelloButton } from "@/components/mentors/SayHelloButton";
import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/data/keigap";
import { getInitials } from "@/lib/utils";
import type { Mentor } from "@/types/keigap";

interface MentorCardProps {
  mentor: Mentor;
}

/**
 * Editorial mentor directory card matching the revamped Mentors design.
 */
export function MentorCard({ mentor }: MentorCardProps) {
  const profileHref = ROUTES.member.mentorProfile(mentor.id);
  const roleLabel = mentor.role ?? "Volunteer mentor";

  return (
    <Card interactive padding="md" className="justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-subtle font-serif text-sm font-medium text-brand"
          >
            {getInitials(mentor.name)}
          </div>
          <span className="inline-flex items-center rounded-md bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-muted">
            {roleLabel}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
          <Link
            href={profileHref}
            className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {mentor.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-xs text-muted">
          {mentor.country} · {mentor.degree}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted">{mentor.bio}</p>
      </div>

      <div className="mt-5">
        <SayHelloButton mentor={mentor} variant="card" />
      </div>
    </Card>
  );
}

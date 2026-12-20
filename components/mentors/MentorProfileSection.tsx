import Link from "next/link";
import { MentorCapacityMeter } from "@/components/mentors/MentorCapacityMeter";
import { SayHelloButton } from "@/components/mentors/SayHelloButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import {
  CheckCircleIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { FIELD_LABELS, ROUTES, getScreenById } from "@/data/keigap";
import { getInitials } from "@/lib/utils";
import type { Mentor } from "@/types/keigap";

const CONVERSATION_TOPICS = [
  "Structuring a focused shortlist of universities and modules",
  "Working backwards from official application and reference deadlines",
  "Understanding student life, housing research, and arrival steps",
  "Keeping verified official university sources at the centre of your plan",
] as const;

interface MentorProfileSectionProps {
  mentor: Mentor;
}

/**
 * Editorial mentor profile header & structured experience overview for /member/mentors/[id].
 */
export function MentorProfileSection({ mentor }: MentorProfileSectionProps) {
  const mentorScreen = getScreenById("mentor");
  const isAtCapacity = mentor.capacity >= mentor.max;
  const slotsAvailable = Math.max(0, mentor.max - mentor.capacity);

  const profileRows = [
    { label: FIELD_LABELS.university, value: mentor.university },
    { label: FIELD_LABELS.country, value: mentor.country },
    { label: FIELD_LABELS.degree, value: mentor.degree },
    { label: FIELD_LABELS.subject, value: mentor.subject },
  ] as const;

  return (
    <Section className="border-b border-border bg-background pt-6 pb-12 sm:pt-8 sm:pb-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-7 flex items-center gap-2 text-xs font-medium text-muted"
      >
        <Link
          href={ROUTES.member.mentors}
          className="transition-colors hover:text-brand"
        >
          Mentor directory
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{mentor.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {mentor.role ?? "Volunteer mentor"}
            </p>
            <Badge variant={isAtCapacity ? "outline" : "neutral"}>
              {isAtCapacity
                ? "Cohort currently full"
                : `${slotsAvailable} ${slotsAvailable === 1 ? "slot" : "slots"} available`}
            </Badge>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-surface-subtle font-serif text-lg font-semibold text-foreground sm:h-18 sm:w-18 sm:text-xl"
            >
              {getInitials(mentor.name)}
            </div>
            <div>
              <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-5xl">
                {mentor.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <GraduationCapIcon className="h-4 w-4 text-brand" />
                  {mentor.university}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-4 w-4 text-muted/80" />
                  {mentor.country}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {mentorScreen.description}
          </p>

          <Card padding="md" className="mt-6 rounded-2xl bg-surface">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {FIELD_LABELS.bio}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {mentor.bio}
            </p>
          </Card>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SayHelloButton mentor={mentor} />
            <ButtonLink
              href={ROUTES.member.mentors}
              variant="outline"
              size="lg"
            >
              Back to directory
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <Card padding="lg" className="rounded-2xl">
            <CardHeader>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {mentorScreen.name}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-foreground">
                Academic &amp; cohort details
              </h2>
            </CardHeader>
            <CardContent className="mt-4 space-y-5">
              <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                {profileRows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted">Cohort capacity</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {mentor.capacity} of {mentor.max} mentees
                  </p>
                </div>
                <MentorCapacityMeter
                  capacity={mentor.capacity}
                  max={mentor.max}
                  barWidthClass="w-28"
                />
              </div>
            </CardContent>
          </Card>

          <div className="rounded-2xl bg-surface-subtle p-6">
            <h2 className="font-serif text-xl font-normal tracking-tight text-foreground">
              Helpful ways to start
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {CONVERSATION_TOPICS.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  GraduationCapIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import {
  JOURNEY_SECTIONS,
  MENTORS,
  PROGRAMS,
  SCHOLARSHIPS,
  getScreenById,
} from "@/data/keigap";

const HERO_STATS = [
  { label: "Sample pathways", value: `${PROGRAMS.length} countries` },
  { label: "Mentor profiles", value: `${MENTORS.length} examples` },
  { label: "Funding directories", value: `${SCHOLARSHIPS.length} official` },
  {
    label: "Journey sections",
    value: `${Object.keys(JOURNEY_SECTIONS).length}-step template`,
  },
] as const;

/**
 * Editorial homepage hero introducing keigap's mission with a structured
 * pathway snapshot card composed from real domain data.
 */
export function HomeHero() {
  const homeScreen = getScreenById("home");
  const featuredProgram = PROGRAMS[0];
  const featuredMentor = MENTORS[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.10),_transparent_52%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Badge variant="brand" className="mb-5">
              <span>Discover · Membership · Member spaces</span>
            </Badge>

            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {homeScreen.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {homeScreen.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/programs" variant="primary" size="lg">
                <span>{homeScreen.cta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <WelcomeTriggerButton variant="outline" size="lg">
                Start your application
              </WelcomeTriggerButton>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-border pt-7 sm:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-surface p-5 shadow-[0_24px_60px_-24px_rgba(20,27,24,0.14)] sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Pathway snapshot
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    From shortlist to arrival
                  </p>
                </div>
                <Badge variant="neutral">Kashmir → Global</Badge>
              </div>

              <div className="mt-4 space-y-3">
                <Link
                  href={`/programs/${featuredProgram.id}`}
                  className="block rounded-2xl border border-border bg-background p-4 transition-colors hover:border-brand-border"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
                      <GraduationCapIcon className="h-4 w-4" />
                      Programme starting point
                    </span>
                    <Badge variant="brand">{featuredProgram.degree}</Badge>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {featuredProgram.name} — {featuredProgram.university}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {featuredProgram.country} · {featuredProgram.subject}
                  </p>
                </Link>

                <Link
                  href={`/mentors/${featuredMentor.id}`}
                  className="block rounded-2xl border border-border bg-background p-4 transition-colors hover:border-brand-border"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
                      <UsersIcon className="h-4 w-4" />
                      Mentor connection
                    </span>
                    <span className="text-xs text-muted">
                      {featuredMentor.capacity}/{featuredMentor.max} capacity
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {featuredMentor.name} · {featuredMentor.university}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {featuredMentor.country} · {featuredMentor.subject}
                  </p>
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-brand-soft p-3.5 text-brand">
                    <AwardIcon className="h-4 w-4" />
                    <p className="mt-2 text-xs font-semibold">
                      Official funding
                    </p>
                    <p className="mt-0.5 text-[11px] text-brand/80">
                      DAAD, Chevening & more
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-surface-subtle p-3.5">
                    <BookOpenIcon className="h-4 w-4 text-brand" />
                    <p className="mt-2 text-xs font-semibold text-foreground">
                      Alumni Library
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Comparable 8-step stories
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

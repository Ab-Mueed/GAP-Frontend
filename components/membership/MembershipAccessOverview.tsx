import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
  LockIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  APPLICATION_STEP_HREFS,
  APPLICATION_STEP_IDS,
  ROUTES,
  getScreenById,
} from "@/data/keigap";

const OPEN_DISCOVER_ITEMS = [
  {
    title: "Programme search & shortlist",
    description:
      "Browse illustrative overseas bachelor’s and master’s starting points and save options.",
    href: ROUTES.programs,
    cta: "Find programmes",
  },
  {
    title: "Become a volunteer mentor",
    description:
      "Students and alumni abroad can submit a mentor profile for review.",
    href: ROUTES.mentors.apply,
    cta: "Become a mentor",
  },
  {
    title: "Temporary student account",
    description:
      "Create a temporary membership account and save your plans before applying.",
    href: ROUTES.signup,
    cta: "Create account",
  },
] as const;

const LOCKED_MEMBER_SPACES = [
  {
    screenId: "scholarships",
    icon: <AwardIcon className="h-4 w-4" />,
  },
  {
    screenId: "resources",
    icon: <BookOpenIcon className="h-4 w-4" />,
  },
  {
    screenId: "guide",
    icon: <CompassIcon className="h-4 w-4" />,
  },
  {
    screenId: "community",
    icon: <UsersIcon className="h-4 w-4" />,
  },
] as const;

/**
 * Reusable Member Access Gate breakdown: compares open Discover tools vs
 * approval-gated Member Spaces and outlines the 5-step application workflow.
 */
export function MembershipAccessOverview() {
  const lockedSpaces = LOCKED_MEMBER_SPACES.map((entry) => ({
    ...entry,
    screen: getScreenById(entry.screenId),
  }));

  const applicationStages = APPLICATION_STEP_IDS.map((id) =>
    getScreenById(id)
  );

  return (
    <>
      <Section tone="subtle">
        <SectionHeader
          eyebrow="Access comparison"
          title="What is open today vs. after approval"
          description="You can explore general discovery tools immediately. Permanent member spaces unlock once your application is reviewed."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card padding="lg">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="brand">Open now · Discover</Badge>
                <CheckCircleIcon className="h-5 w-5 text-brand" />
              </div>
              <h3 className="mt-2 font-serif text-xl font-normal tracking-tight text-foreground sm:text-2xl">
                Browse freely before applying
              </h3>
            </CardHeader>
            <CardContent className="mt-4 space-y-3">
              {OPEN_DISCOVER_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-background p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                  <ButtonLink
                    href={item.href}
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                  >
                    {item.cta}
                  </ButtonLink>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card padding="lg" className="border-brand-border/80">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="neutral">
                  <LockIcon className="h-3.5 w-3.5 text-brand" />
                  <span>Unlocks after approval</span>
                </Badge>
              </div>
              <h3 className="mt-2 font-serif text-xl font-normal tracking-tight text-foreground sm:text-2xl">
                Permanent member spaces
              </h3>
            </CardHeader>
            <CardContent className="mt-4 grid gap-3 sm:grid-cols-2">
              {lockedSpaces.map(({ screen, icon }) => (
                <div
                  key={screen.id}
                  className="rounded-2xl border border-border bg-surface-subtle/65 p-4"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {icon}
                  </span>
                  <p className="mt-2.5 text-sm font-semibold text-foreground">
                    {screen.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {screen.description}
                  </p>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <span className="text-xs text-muted">
                Also unlocks direct member &amp; mentor contact
              </span>
              <ButtonLink
                href={ROUTES.resources}
                variant="ghost"
                size="sm"
                className="px-0 text-brand hover:bg-transparent hover:text-brand-hover"
              >
                <span>Explore Resources</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </ButtonLink>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Membership · Step by step"
          title="How membership review works"
          description="Save your progress as you go across five clear stages. Approval requires a verified academic percentage of at least 75%."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {applicationStages.map((stage, index) => {
            const href = APPLICATION_STEP_HREFS[APPLICATION_STEP_IDS[index]];
            const card = (
              <Card padding="md" interactive className="h-full">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                  {stage.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {stage.description}
                </p>
                {href ? (
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand">
                    <span>Open step</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                ) : null}
              </Card>
            );

            return href ? (
              <Link
                key={stage.id}
                href={href}
                className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {card}
              </Link>
            ) : (
              <div key={stage.id}>{card}</div>
            );
          })}
        </div>
      </Section>
    </>
  );
}

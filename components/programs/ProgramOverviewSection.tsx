import Link from "next/link";
import { SaveProgramButton } from "@/components/programs/SaveProgramButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { FIELD_LABELS, getScreenById } from "@/data/keigap";
import type { Program } from "@/types/keigap";

const VERIFICATION_CHECKS = [
  "Confirm the exact degree title, curriculum, and intake deadlines on the official university website",
  "Verify academic eligibility, subject prerequisites, and any required conversion basis",
  "Check English language test requirements and accepted exemptions",
  "Review tuition fees, living costs, and matching official scholarship timelines separately",
] as const;

interface ProgramOverviewSectionProps {
  program: Program;
}

/**
 * Reusable overview header & structured details panel for a programme starting point.
 */
export function ProgramOverviewSection({
  program,
}: ProgramOverviewSectionProps) {
  const programScreen = getScreenById("program");

  const summaryRows = [
    { label: FIELD_LABELS.university, value: program.university },
    { label: FIELD_LABELS.country, value: program.country },
    { label: FIELD_LABELS.degree, value: program.degree },
    { label: FIELD_LABELS.subject, value: program.subject },
  ] as const;

  return (
    <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.09),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-muted"
      >
        <Link href="/programs" className="transition-colors hover:text-brand">
          Programme search
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{program.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="brand">{program.degree}</Badge>
            <Badge variant="neutral">{program.subject}</Badge>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {program.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted sm:text-base">
            <span className="inline-flex items-center gap-2 font-medium text-foreground/90">
              <GraduationCapIcon className="h-4 w-4 text-brand" />
              {program.university}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-muted" />
              {program.country}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {programScreen.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={program.url} external variant="primary" size="lg">
              <span>{programScreen.cta}</span>
              <ExternalLinkIcon className="h-4 w-4" />
            </ButtonLink>

            <SaveProgramButton
              programId={program.id}
              programName={`${program.name} at ${program.university}`}
              showLabel
            />

            <WelcomeTriggerButton variant="outline" size="lg">
              <span>Start your application</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <Card padding="lg">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                {programScreen.name}
              </p>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Starting point details
              </h2>
            </CardHeader>
            <CardContent className="mt-4">
              <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                {summaryRows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          <Card padding="lg" className="bg-surface-subtle/60">
            <CardHeader>
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Before you apply
              </h2>
            </CardHeader>
            <CardContent className="mt-3">
              <ul className="space-y-2.5">
                {VERIFICATION_CHECKS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}

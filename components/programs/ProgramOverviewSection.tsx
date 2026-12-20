import Link from "next/link";
import { ProgramMonogram } from "@/components/programs/ProgramMonogram";
import { SaveProgramButton } from "@/components/programs/SaveProgramButton";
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
import { FIELD_LABELS, ROUTES, getScreenById } from "@/data/keigap";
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
 * Editorial overview header & structured details panel for /programs/[id].
 */
export function ProgramOverviewSection({
  program,
}: ProgramOverviewSectionProps) {
  const programScreen = getScreenById("program");
  const locationLabel = program.city
    ? `${program.city}, ${program.country}`
    : program.country;

  const summaryRows = [
    { label: FIELD_LABELS.university, value: program.university },
    { label: FIELD_LABELS.country, value: locationLabel },
    { label: FIELD_LABELS.degree, value: program.degree },
    { label: FIELD_LABELS.subject, value: program.subject },
  ] as const;

  return (
    <Section className="border-b border-border bg-background pt-10 pb-12 sm:pt-12 sm:pb-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-7 flex items-center gap-2 text-xs font-medium text-muted"
      >
        <Link
          href={ROUTES.programs}
          className="transition-colors hover:text-brand"
        >
          Programme search
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{program.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3.5">
            <ProgramMonogram program={program} size="lg" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {program.degree} · {program.subject}
            </p>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {program.name}
          </h1>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <GraduationCapIcon className="h-4 w-4 text-brand" />
              {program.university}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-muted/80" />
              {locationLabel}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {programScreen.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={program.url} external variant="primary" size="lg">
              <span>{programScreen.cta}</span>
              <ExternalLinkIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>

            <SaveProgramButton
              programId={program.id}
              programName={`${program.name} at ${program.university}`}
              showLabel
            />

            <WelcomeTriggerButton variant="outline" size="lg">
              <span>Start your application</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </WelcomeTriggerButton>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <Card padding="lg" className="rounded-2xl">
            <CardHeader>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {programScreen.name}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-foreground">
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

          <div className="rounded-2xl bg-surface-subtle p-6">
            <h2 className="font-serif text-xl font-normal tracking-tight text-foreground">
              Before you apply
            </h2>
            <ul className="mt-3.5 space-y-2.5">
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
          </div>
        </div>
      </div>
    </Section>
  );
}

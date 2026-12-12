import type { Metadata } from "next";
import Link from "next/link";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { AlumniLibraryPreview } from "@/components/resources/AlumniLibraryPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { JOURNEY_SECTIONS, getScreenById } from "@/data/keigap";

const alumniScreen = getScreenById("alumni");

export const metadata: Metadata = {
  title: alumniScreen.name,
  description: alumniScreen.description,
};

export default function AlumniLibraryPage() {
  const sectionLabels = Object.values(JOURNEY_SECTIONS);

  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-muted"
        >
          <Link href="/resources" className="transition-colors hover:text-brand">
            Resources
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{alumniScreen.name}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {alumniScreen.group} · {alumniScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {alumniScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {alumniScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/journey-edit" variant="primary" size="md">
              <span>{alumniScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/compare" variant="outline" size="md">
              Compare journeys
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={alumniScreen.name}>
          <div className="space-y-10">
            <AlumniLibraryPreview showHeading={false} />

            <Card padding="lg" className="bg-surface-subtle/60">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Shared 8-section template
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    Compare journeys across identical sections
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {sectionLabels.map((label, index) => (
                      <Badge key={label} variant="neutral">
                        {index + 1}. {label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <ButtonLink
                    href="/compare"
                    variant="primary"
                    size="md"
                  >
                    <span>Compare side by side</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/guide" variant="outline" size="md">
                    Open checklist
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </div>
        </MemberSpaceGate>
      </Section>
    </>
  );
}

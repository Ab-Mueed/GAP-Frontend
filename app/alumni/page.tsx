import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { AlumniLibraryPreview } from "@/components/resources/AlumniLibraryPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JOURNEY_SECTIONS, ROUTES, getScreenById } from "@/data/keigap";

const alumniScreen = getScreenById("alumni");

export const metadata: Metadata = {
  title: alumniScreen.name,
  description: alumniScreen.description,
};

export default function AlumniLibraryPage() {
  const sectionLabels = Object.values(JOURNEY_SECTIONS);

  return (
    <>
      <PageHeader
        eyebrow={`${alumniScreen.group} · ${alumniScreen.name}`}
        title={alumniScreen.title}
        description={alumniScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: alumniScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.journeyEdit} variant="primary" size="md">
              <span>{alumniScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.compare} variant="outline" size="md">
              Compare journeys
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={alumniScreen.name}>
          <div className="space-y-10">
            <AlumniLibraryPreview showHeading={false} />

            <div className="rounded-2xl bg-surface-subtle p-7 sm:p-10">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Shared 8-section template
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                    Compare journeys across identical sections
                  </h2>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {sectionLabels.map((label, index) => (
                      <Badge key={label} variant="neutral">
                        {index + 1}. {label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <ButtonLink href={ROUTES.compare} variant="primary" size="md">
                    <span>Compare side by side</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0" />
                  </ButtonLink>
                  <ButtonLink href={ROUTES.guide} variant="outline" size="md">
                    Open checklist
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </MemberSpaceGate>
      </Section>
    </>
  );
}

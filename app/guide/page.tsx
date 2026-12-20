import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { PreparationChecklist } from "@/components/resources/PreparationChecklist";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const guideScreen = getScreenById("guide");

export const metadata: Metadata = {
  title: guideScreen.name,
  description: guideScreen.description,
};

export default function GuidePage() {
  return (
    <>
      <PageHeader
        eyebrow={`${guideScreen.group} · ${guideScreen.name}`}
        title={guideScreen.title}
        description={guideScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: guideScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.resources} variant="outline" size="md">
              <span>All resources</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.scholarships} variant="ghost" size="md">
              Scholarships
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={guideScreen.name}>
          <div className="space-y-10">
            <PreparationChecklist />

            <div className="rounded-2xl bg-surface-subtle p-7 sm:p-10">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Connected Member Spaces
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                    See how alumni handled these eight steps
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Every journey in the Alumni Library uses these same eight
                    sections so you can compare timelines, budgets, and lessons.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <ButtonLink href={ROUTES.alumni} variant="primary" size="md">
                    <span>Explore the Alumni Library</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0" />
                  </ButtonLink>
                  <ButtonLink href={ROUTES.compare} variant="outline" size="md">
                    Compare journeys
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

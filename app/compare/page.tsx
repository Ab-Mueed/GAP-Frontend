import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { JourneyComparisonTable } from "@/components/resources/JourneyComparisonTable";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const compareScreen = getScreenById("compare");

export const metadata: Metadata = {
  title: compareScreen.name,
  description: compareScreen.description,
};

export default function CompareJourneysPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${compareScreen.group} · ${compareScreen.name}`}
        title={compareScreen.title}
        description={compareScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: "Alumni Library", href: ROUTES.alumni },
          { label: compareScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.alumni} variant="primary" size="md">
              <span>Explore Alumni Library</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.guide} variant="outline" size="md">
              Open checklist
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={compareScreen.name}>
          <JourneyComparisonTable showHeading={false} />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

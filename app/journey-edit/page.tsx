import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { ContributionEditor } from "@/components/resources/ContributionEditor";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const editScreen = getScreenById("journey-edit");

export const metadata: Metadata = {
  title: editScreen.name,
  description: editScreen.description,
};

export default function ContributionEditorPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${editScreen.group} · ${editScreen.name}`}
        title={editScreen.title}
        description={editScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: "Alumni Library", href: ROUTES.alumni },
          { label: editScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.myJourneys} variant="outline" size="md">
              My contributions
            </ButtonLink>
            <ButtonLink href={ROUTES.alumni} variant="ghost" size="md">
              Browse Alumni Library
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={editScreen.name}>
          <ContributionEditor />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

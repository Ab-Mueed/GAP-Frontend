import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { AlumniAttachmentsWorkspace } from "@/components/resources/AlumniAttachmentsWorkspace";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const filesScreen = getScreenById("journey-files");

export const metadata: Metadata = {
  title: filesScreen.name,
  description: filesScreen.description,
};

export default function AlumniAttachmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${filesScreen.group} · ${filesScreen.name}`}
        title={filesScreen.title}
        description={filesScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: "Alumni Library", href: ROUTES.alumni },
          { label: filesScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.journeyEdit} variant="outline" size="md">
              Contribution editor
            </ButtonLink>
            <ButtonLink href={ROUTES.myJourneys} variant="ghost" size="md">
              My contributions
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={filesScreen.name}>
          <AlumniAttachmentsWorkspace />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

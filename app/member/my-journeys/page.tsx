import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { MyContributionsView } from "@/components/resources/MyContributionsView";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const myJourneysScreen = getScreenById("my-journeys");

export const metadata: Metadata = {
  title: myJourneysScreen.name,
  description: myJourneysScreen.description,
};

export default function MyContributionsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${myJourneysScreen.group} · ${myJourneysScreen.name}`}
        title={myJourneysScreen.title}
        description={myJourneysScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: "Alumni Library", href: ROUTES.alumni },
          { label: myJourneysScreen.name },
        ]}
        actions={
          <>
            <ButtonLink href={ROUTES.journeyEdit} variant="primary" size="md">
              <span>{myJourneysScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.alumni} variant="outline" size="md">
              Alumni Library
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={myJourneysScreen.name}>
          <MyContributionsView />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

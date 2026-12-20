import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { PrivateMessagesWorkspace } from "@/components/messages/PrivateMessagesWorkspace";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const messagesScreen = getScreenById("messages");

export const metadata: Metadata = {
  title: messagesScreen.name,
  description: messagesScreen.description,
};

export default function PrivateMessagesPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${messagesScreen.group} · ${messagesScreen.name}`}
        title={messagesScreen.title}
        description={messagesScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: messagesScreen.name },
        ]}
        actions={
          <>
            <ButtonLink
              href={ROUTES.member.mentors}
              variant="outline"
              size="md"
            >
              Mentor directory
            </ButtonLink>
            <ButtonLink href={ROUTES.community} variant="ghost" size="md">
              Community questions
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={messagesScreen.name}>
          <PrivateMessagesWorkspace />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

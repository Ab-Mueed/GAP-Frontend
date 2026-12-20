import type { Metadata } from "next";
import { ArchivedApplicationView } from "@/components/membership/ArchivedApplicationView";
import { ReapplyButton } from "@/components/membership/ReapplyButton";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const archivedScreen = getScreenById("archived");

export const metadata: Metadata = {
  title: archivedScreen.name,
  description: archivedScreen.description,
};

export default function ArchivedApplicationPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${archivedScreen.group} · ${archivedScreen.name}`}
        title={archivedScreen.title}
        description={archivedScreen.description}
        actions={
          <>
            <ReapplyButton />
            <ButtonLink
              href={ROUTES.membership.status}
              variant="outline"
              size="md"
            >
              Application status
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <ArchivedApplicationView />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { AdminSpaceGate } from "@/components/admin/AdminSpaceGate";
import { MentorApplicationsQueue } from "@/components/admin/MentorApplicationsQueue";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const mentorScreen = getScreenById("admin-mentors");

export const metadata: Metadata = {
  title: mentorScreen.name,
  description: mentorScreen.description,
};

export default function AdminMentorsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${mentorScreen.group} · ${mentorScreen.name}`}
        title={mentorScreen.title}
        description={mentorScreen.description}
        breadcrumbs={[
          { label: "Administration", href: ROUTES.admin.root },
          { label: mentorScreen.name },
        ]}
        actions={
          <ButtonLink href={ROUTES.member.mentors} variant="outline" size="md">
            View Mentor directory
          </ButtonLink>
        }
      />

      <Section className="py-10 sm:py-14">
        <AdminSpaceGate>
          <MentorApplicationsQueue />
        </AdminSpaceGate>
      </Section>
    </>
  );
}

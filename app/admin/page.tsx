import type { Metadata } from "next";
import { AdminSpaceGate } from "@/components/admin/AdminSpaceGate";
import { ApplicationQueueExplorer } from "@/components/admin/ApplicationQueueExplorer";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const queueScreen = getScreenById("admin-applications");

export const metadata: Metadata = {
  title: queueScreen.name,
  description: queueScreen.description,
};

export default function AdminApplicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${queueScreen.group} · ${queueScreen.name}`}
        title={queueScreen.title}
        description={queueScreen.description}
        actions={
          <ButtonLink href={ROUTES.admin.access} variant="outline" size="md">
            Manage access
          </ButtonLink>
        }
      />

      <Section className="py-10 sm:py-14">
        <AdminSpaceGate>
          <ApplicationQueueExplorer />
        </AdminSpaceGate>
      </Section>
    </>
  );
}

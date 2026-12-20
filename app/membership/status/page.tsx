import type { Metadata } from "next";
import { ApplicationStatusOverview } from "@/components/membership/ApplicationStatusOverview";
import { ApplicationStepper } from "@/components/membership/ApplicationStepper";
import { StatusHeaderActions } from "@/components/membership/StatusHeaderActions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const statusScreen = getScreenById("status");

export const metadata: Metadata = {
  title: statusScreen.name,
  description: statusScreen.description,
};

export default function ApplicationStatusPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${statusScreen.group} · ${statusScreen.name}`}
        title={statusScreen.title}
        description={statusScreen.description}
        actions={<StatusHeaderActions />}
      >
        <ApplicationStepper />
      </PageHeader>

      <Section className="py-10 sm:py-14">
        <ApplicationStatusOverview />
      </Section>
    </>
  );
}

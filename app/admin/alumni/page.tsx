import type { Metadata } from "next";
import { AdminSpaceGate } from "@/components/admin/AdminSpaceGate";
import { AlumniReviewQueue } from "@/components/admin/AlumniReviewQueue";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const alumniScreen = getScreenById("admin-alumni");

export const metadata: Metadata = {
  title: alumniScreen.name,
  description: alumniScreen.description,
};

export default function AdminAlumniPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${alumniScreen.group} · ${alumniScreen.name}`}
        title={alumniScreen.title}
        description={alumniScreen.description}
        breadcrumbs={[
          { label: "Administration", href: ROUTES.admin.root },
          { label: alumniScreen.name },
        ]}
        actions={
          <ButtonLink href={ROUTES.alumni} variant="outline" size="md">
            View Alumni Library
          </ButtonLink>
        }
      />

      <Section className="py-10 sm:py-14">
        <AdminSpaceGate>
          <AlumniReviewQueue />
        </AdminSpaceGate>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { AdminAccessManager } from "@/components/admin/AdminAccessManager";
import { AdminSpaceGate } from "@/components/admin/AdminSpaceGate";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const accessScreen = getScreenById("admin-access");

export const metadata: Metadata = {
  title: accessScreen.name,
  description: accessScreen.description,
};

export default function AdminAccessPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${accessScreen.group} · ${accessScreen.name}`}
        title={accessScreen.title}
        description={accessScreen.description}
        breadcrumbs={[
          { label: "Administration", href: ROUTES.admin.root },
          { label: accessScreen.name },
        ]}
        actions={
          <ButtonLink href={ROUTES.admin.root} variant="outline" size="md">
            Application queue
          </ButtonLink>
        }
      />

      <Section className="py-10 sm:py-14">
        <AdminSpaceGate>
          <AdminAccessManager />
        </AdminSpaceGate>
      </Section>
    </>
  );
}

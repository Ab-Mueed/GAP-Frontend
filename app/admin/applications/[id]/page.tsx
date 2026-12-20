import type { Metadata } from "next";
import { AdminSpaceGate } from "@/components/admin/AdminSpaceGate";
import { ApplicationReviewWorkspace } from "@/components/admin/ApplicationReviewWorkspace";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  ADMIN_SAMPLE_APPLICATIONS,
  ROUTES,
  getAdminApplicationById,
  getScreenById,
} from "@/data/keigap";

const reviewScreen = getScreenById("admin-review");

export function generateStaticParams() {
  return ADMIN_SAMPLE_APPLICATIONS.map((item) => ({ id: item.id }));
}

export async function generateMetadata(
  props: PageProps<"/admin/applications/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const application = getAdminApplicationById(id);

  if (!application) {
    return { title: reviewScreen.name };
  }

  return {
    title: `${application.name} — ${reviewScreen.name}`,
    description: reviewScreen.description,
  };
}

export default async function AdminApplicationReviewPage(
  props: PageProps<"/admin/applications/[id]">
) {
  const { id } = await props.params;
  const application = getAdminApplicationById(id);

  return (
    <>
      <PageHeader
        eyebrow={`${reviewScreen.group} · ${reviewScreen.name}`}
        title={application ? application.name : reviewScreen.title}
        description={reviewScreen.description}
        breadcrumbs={[
          { label: "Administration", href: ROUTES.admin.root },
          { label: "Student applications", href: ROUTES.admin.root },
          { label: application ? application.name : "Review" },
        ]}
        actions={
          <ButtonLink href={ROUTES.admin.root} variant="outline" size="md">
            Back to queue
          </ButtonLink>
        }
      />

      <Section className="py-10 sm:py-14">
        <AdminSpaceGate showSubNav={false}>
          <ApplicationReviewWorkspace applicationId={id} />
        </AdminSpaceGate>
      </Section>
    </>
  );
}

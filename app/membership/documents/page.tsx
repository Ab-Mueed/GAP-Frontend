import type { Metadata } from "next";
import { DocumentsForm } from "@/components/membership/DocumentsForm";
import { MembershipStepLayout } from "@/components/membership/MembershipStepLayout";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const documentsScreen = getScreenById("documents");

export const metadata: Metadata = {
  title: documentsScreen.name,
  description: documentsScreen.description,
};

export default function DocumentsPage() {
  return (
    <MembershipStepLayout
      stepId="documents"
      headerActions={
        <>
          <Button
            type="submit"
            form="documents-form"
            variant="primary"
            size="md"
          >
            <span>{documentsScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
          <ButtonLink
            href={ROUTES.membership.status}
            variant="outline"
            size="md"
          >
            Application status
          </ButtonLink>
        </>
      }
    >
      <DocumentsForm />
    </MembershipStepLayout>
  );
}

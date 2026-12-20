import type { Metadata } from "next";
import { AcademicsForm } from "@/components/membership/AcademicsForm";
import { MembershipStepLayout } from "@/components/membership/MembershipStepLayout";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const academicsScreen = getScreenById("academics");

export const metadata: Metadata = {
  title: academicsScreen.name,
  description: academicsScreen.description,
};

export default function AcademicsPage() {
  return (
    <MembershipStepLayout
      stepId="academics"
      headerActions={
        <>
          <Button
            type="submit"
            form="academics-form"
            variant="primary"
            size="md"
          >
            <span>{academicsScreen.cta}</span>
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
      <AcademicsForm />
    </MembershipStepLayout>
  );
}

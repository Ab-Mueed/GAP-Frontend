import type { Metadata } from "next";
import { InterviewForm } from "@/components/membership/InterviewForm";
import { MembershipStepLayout } from "@/components/membership/MembershipStepLayout";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const interviewScreen = getScreenById("interview");

export const metadata: Metadata = {
  title: interviewScreen.name,
  description: interviewScreen.description,
};

export default function InterviewPage() {
  return (
    <MembershipStepLayout
      stepId="interview"
      headerActions={
        <>
          <Button
            type="submit"
            form="interview-form"
            variant="primary"
            size="md"
          >
            <span>{interviewScreen.cta}</span>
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
      <InterviewForm />
    </MembershipStepLayout>
  );
}

import type { Metadata } from "next";
import { MembershipStepLayout } from "@/components/membership/MembershipStepLayout";
import { SubmitReviewForm } from "@/components/membership/SubmitReviewForm";
import { ButtonLink } from "@/components/ui/Button";
import { ROUTES, getScreenById } from "@/data/keigap";

const submitScreen = getScreenById("submit");

export const metadata: Metadata = {
  title: submitScreen.name,
  description: submitScreen.description,
};

export default function SubmitApplicationPage() {
  return (
    <MembershipStepLayout
      stepId="submit"
      headerActions={
        <ButtonLink
          href={ROUTES.membership.status}
          variant="outline"
          size="md"
        >
          Application status
        </ButtonLink>
      }
    >
      <SubmitReviewForm />
    </MembershipStepLayout>
  );
}

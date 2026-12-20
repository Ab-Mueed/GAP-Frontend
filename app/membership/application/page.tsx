import type { Metadata } from "next";
import { AboutYouForm } from "@/components/membership/AboutYouForm";
import { MembershipStepLayout } from "@/components/membership/MembershipStepLayout";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const aboutYouScreen = getScreenById("application");

export const metadata: Metadata = {
  title: aboutYouScreen.name,
  description: aboutYouScreen.description,
};

export default function AboutYouPage() {
  return (
    <MembershipStepLayout
      stepId="application"
      headerActions={
        <>
          <Button
            type="submit"
            form="about-you-form"
            variant="primary"
            size="md"
          >
            <span>{aboutYouScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
          <ButtonLink href={ROUTES.membership.gate} variant="outline" size="md">
            Membership overview
          </ButtonLink>
        </>
      }
    >
      <AboutYouForm />
    </MembershipStepLayout>
  );
}

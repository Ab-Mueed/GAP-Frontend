import type { Metadata } from "next";
import { AboutYouForm } from "@/components/membership/AboutYouForm";
import { AboutYouSidebar } from "@/components/membership/AboutYouSidebar";
import { ApplicationStatusBanner } from "@/components/membership/ApplicationStatusBanner";
import { ApplicationStepper } from "@/components/membership/ApplicationStepper";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";

const aboutYouScreen = getScreenById("application");

export const metadata: Metadata = {
  title: aboutYouScreen.name,
  description: aboutYouScreen.description,
};

export default function AboutYouPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${aboutYouScreen.group} · ${aboutYouScreen.name}`}
        title={aboutYouScreen.title}
        description={aboutYouScreen.description}
        actions={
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
            <ButtonLink
              href={ROUTES.membership.gate}
              variant="outline"
              size="md"
            >
              Membership overview
            </ButtonLink>
          </>
        }
      >
        <div className="space-y-6">
          <ApplicationStatusBanner />
          <ApplicationStepper currentStep="application" />
        </div>
      </PageHeader>

      <Section className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <AboutYouForm />
          <AboutYouSidebar />
        </div>
      </Section>
    </>
  );
}

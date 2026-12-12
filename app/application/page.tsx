import type { Metadata } from "next";
import { AboutYouForm } from "@/components/membership/AboutYouForm";
import { AboutYouSidebar } from "@/components/membership/AboutYouSidebar";
import { ApplicationStatusBanner } from "@/components/membership/ApplicationStatusBanner";
import { ApplicationStepper } from "@/components/membership/ApplicationStepper";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const aboutYouScreen = getScreenById("application");

export const metadata: Metadata = {
  title: aboutYouScreen.name,
  description: aboutYouScreen.description,
};

export default function AboutYouPage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.09),_transparent_52%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {aboutYouScreen.group} · {aboutYouScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {aboutYouScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {aboutYouScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              form="about-you-form"
              variant="primary"
              size="md"
            >
              <span>{aboutYouScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <ButtonLink href="/member-gate" variant="outline" size="md">
              Membership overview
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8">
          <ApplicationStatusBanner />
        </div>

        <ApplicationStepper currentStep="application" className="mt-6" />
      </Section>

      <Section className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <AboutYouForm />
          <AboutYouSidebar />
        </div>
      </Section>
    </>
  );
}

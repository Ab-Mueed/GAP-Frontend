import type { Metadata } from "next";
import { ApplicationStatusOverview } from "@/components/membership/ApplicationStatusOverview";
import { ApplicationStepper } from "@/components/membership/ApplicationStepper";
import { StatusHeaderActions } from "@/components/membership/StatusHeaderActions";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const statusScreen = getScreenById("status");

export const metadata: Metadata = {
  title: statusScreen.name,
  description: statusScreen.description,
};

export default function ApplicationStatusPage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.09),_transparent_52%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {statusScreen.group} · {statusScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {statusScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {statusScreen.description}
            </p>
          </div>

          <StatusHeaderActions />
        </div>

        <ApplicationStepper className="mt-8" />
      </Section>

      <Section className="py-10 sm:py-14">
        <ApplicationStatusOverview />
      </Section>
    </>
  );
}

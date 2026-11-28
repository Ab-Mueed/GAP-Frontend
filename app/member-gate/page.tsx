import type { Metadata } from "next";
import { MemberGateStatusBanner } from "@/components/membership/MemberGateStatusBanner";
import { MembershipAccessOverview } from "@/components/membership/MembershipAccessOverview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { getScreenById } from "@/data/keigap";

const gateScreen = getScreenById("member-gate");

export const metadata: Metadata = {
  title: gateScreen.name,
  description: gateScreen.description,
};

export default function MemberGatePage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.09),_transparent_52%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {gateScreen.group} · {gateScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {gateScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {gateScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WelcomeTriggerButton variant="primary" size="md">
              <span>{gateScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
            <ButtonLink href="/signin" variant="outline" size="md">
              Sign in
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8">
          <MemberGateStatusBanner />
        </div>
      </Section>

      <MembershipAccessOverview />
    </>
  );
}

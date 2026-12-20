import type { Metadata } from "next";
import { MemberGateStatusBanner } from "@/components/membership/MemberGateStatusBanner";
import { MembershipAccessOverview } from "@/components/membership/MembershipAccessOverview";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { ROUTES, getScreenById } from "@/data/keigap";

const gateScreen = getScreenById("member-gate");

export const metadata: Metadata = {
  title: gateScreen.name,
  description: gateScreen.description,
};

export default function MemberGatePage() {
  return (
    <>
      <PageHeader
        eyebrow={`${gateScreen.group} · ${gateScreen.name}`}
        title={gateScreen.title}
        description={gateScreen.description}
        actions={
          <>
            <WelcomeTriggerButton variant="primary" size="md">
              <span>{gateScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </WelcomeTriggerButton>
            <ButtonLink href={ROUTES.signin} variant="outline" size="md">
              Sign in
            </ButtonLink>
          </>
        }
      >
        <MemberGateStatusBanner />
      </PageHeader>

      <MembershipAccessOverview />
    </>
  );
}

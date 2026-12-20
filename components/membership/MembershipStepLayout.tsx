import type { ReactNode } from "react";
import { ApplicationStatusBanner } from "@/components/membership/ApplicationStatusBanner";
import { ApplicationStepper } from "@/components/membership/ApplicationStepper";
import { MembershipStepSidebar } from "@/components/membership/MembershipStepSidebar";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ROUTES, getScreenById } from "@/data/keigap";
import type { ApplicationStepId } from "@/types/keigap";

interface MembershipStepLayoutProps {
  stepId: ApplicationStepId;
  headerActions?: ReactNode;
  children: ReactNode;
}

/**
 * Shared editorial layout for Steps 1–5 (/application, /academics, /interview,
 * /documents, /submit) combining PageHeader, ApplicationStatusBanner,
 * ApplicationStepper, form container, and MembershipStepSidebar.
 */
export function MembershipStepLayout({
  stepId,
  headerActions,
  children,
}: MembershipStepLayoutProps) {
  const screen = getScreenById(stepId);

  return (
    <>
      <PageHeader
        eyebrow={`${screen.group} · ${screen.name}`}
        title={screen.title}
        description={screen.description}
        actions={
          headerActions ?? (
            <ButtonLink
              href={ROUTES.membership.status}
              variant="outline"
              size="md"
            >
              Application status
            </ButtonLink>
          )
        }
      >
        <div className="space-y-6">
          <ApplicationStatusBanner />
          <ApplicationStepper currentStep={stepId} />
        </div>
      </PageHeader>

      <Section className="py-10 sm:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          {children}
          <MembershipStepSidebar currentStep={stepId} />
        </div>
      </Section>
    </>
  );
}

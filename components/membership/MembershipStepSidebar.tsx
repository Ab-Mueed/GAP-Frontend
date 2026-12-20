import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircleIcon, LockIcon } from "@/components/ui/Icons";
import {
  APPLICATION_STEP_HREFS,
  APPLICATION_STEP_IDS,
  ROUTES,
  getScreenById,
} from "@/data/keigap";
import type { ApplicationStepId } from "@/types/keigap";

interface MembershipStepSidebarProps {
  currentStep: ApplicationStepId;
}

/**
 * Step-aware sidebar for Steps 1–5 of the Permanent Membership application.
 */
export function MembershipStepSidebar({
  currentStep,
}: MembershipStepSidebarProps) {
  const currentIndex = APPLICATION_STEP_IDS.indexOf(currentStep);
  const upcomingSteps = APPLICATION_STEP_IDS.filter(
    (_, index) => index > currentIndex
  ).map((id) => ({
    id,
    stepNumber: APPLICATION_STEP_IDS.indexOf(id) + 1,
    screen: getScreenById(id),
    href: APPLICATION_STEP_HREFS[id],
  }));

  return (
    <aside className="space-y-4">
      <Card padding="md" className="rounded-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          {upcomingSteps.length > 0 ? "After this step" : "Final step"}
        </p>
        {upcomingSteps.length > 0 ? (
          <ol className="mt-3.5 space-y-3">
            {upcomingSteps.map(({ id, stepNumber, screen, href }) => (
              <li key={id} className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
                  {stepNumber}
                </span>
                <span>
                  {href ? (
                    <Link
                      href={href}
                      className="block text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      {screen.name}
                    </Link>
                  ) : (
                    <span className="block text-sm font-medium text-foreground">
                      {screen.name}
                    </span>
                  )}
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                    {screen.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-2.5 text-xs leading-relaxed text-muted">
            Once submitted, our reviewers verify your 75%+ academic equivalent
            and written interview, and feedback appears on{" "}
            <Link
              href={ROUTES.membership.status}
              className="font-medium text-foreground underline underline-offset-2 hover:text-brand"
            >
              Application status
            </Link>
            .
          </p>
        )}
      </Card>

      <div className="rounded-2xl bg-surface-subtle p-5">
        <div className="flex items-start gap-2.5">
          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p className="text-xs leading-relaxed text-muted sm:text-sm">
            <span className="font-medium text-foreground">
              Saved on this device.
            </span>{" "}
            Your draft stays in your browser while you complete each step at
            your own pace.
          </p>
        </div>
      </div>

      <Card padding="md" className="rounded-2xl">
        <div className="flex items-start gap-2.5">
          <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <div>
            <p className="text-xs leading-relaxed text-muted sm:text-sm">
              Resources, Scholarships, Community, and Mentors unlock once your
              membership is approved.
            </p>
            <ButtonLink
              href={ROUTES.membership.gate}
              variant="ghost"
              size="sm"
              className="mt-1 px-0 text-brand hover:bg-transparent hover:text-brand-hover"
            >
              How membership works
            </ButtonLink>
          </div>
        </div>
      </Card>
    </aside>
  );
}

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { getScreenById } from "@/data/keigap";

const ELIGIBILITY_HIGHLIGHTS = [
  "Save progress across personal details, academics, interview, and documents",
  "Approval requires a verified academic percentage of at least 75%",
  "Full access to Scholarships, Alumni Library, Community Q&A, and messaging",
] as const;

/**
 * Bottom conversion banner aligned with the Member access gate screen copy.
 */
export function MembershipCtaSection() {
  const gateScreen = getScreenById("member-gate");

  return (
    <Section id="membership-cta" tone="default" className="pt-4 sm:pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-white shadow-[0_24px_60px_-24px_rgba(33,93,73,0.45)] sm:px-10 sm:py-14 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge variant="subtle" className="mb-4">
              Membership · Permanent Access
            </Badge>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {gateScreen.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {gateScreen.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {ELIGIBILITY_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/90"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <WelcomeTriggerButton variant="inverted" size="lg">
              <span>{gateScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
            <ButtonLink
              href="/#programmes"
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10 hover:text-white"
            >
              Browse programmes first
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

import type { Metadata } from "next";
import { SignInCard } from "@/components/auth/SignInCard";
import { Badge } from "@/components/ui/Badge";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const signInScreen = getScreenById("signin");

const ACCOUNT_BENEFITS = [
  "Save temporary application drafts across personal details, academics, and documents",
  "Shortlist overseas programmes and explore fictional mentor examples",
  "Unlock Scholarships, Alumni Library, and Community after membership approval",
] as const;

export const metadata: Metadata = {
  title: signInScreen.name,
  description: signInScreen.description,
};

export default function SignInPage() {
  return (
    <Section className="py-12 sm:py-16 lg:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:pt-4">
          <Badge variant="neutral" className="mb-4">
            keigap · Membership access
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Continue at your own pace.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Sign in to resume a saved application draft, or test the prototype
            instantly with a sample applicant or approved permanent member
            account.
          </p>

          <ul className="mt-6 space-y-3 border-t border-border pt-6">
            {ACCOUNT_BENEFITS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-foreground/85"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <SignInCard />
        </div>
      </div>
    </Section>
  );
}

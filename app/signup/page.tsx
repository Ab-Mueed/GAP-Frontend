import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/AuthPageShell";
import { SignUpCard } from "@/components/auth/SignUpCard";

const SIGNUP_HIGHLIGHTS = [
  "Save progress across personal details, academics, questionnaire, and documents",
  "Shortlist overseas bachelor’s and master’s programmes while you prepare",
  "Unlock Scholarships, Alumni Library, Community, and Mentors upon approval",
] as const;

export const metadata: Metadata = {
  title: "Create temporary account",
  description:
    "Create a temporary keigap student account to begin your permanent membership application.",
};

export default function SignUpPage() {
  return (
    <AuthPageShell
      eyebrow="Permanent membership"
      title="A first step towards your next chapter."
      description="Create a temporary student account to save your membership questionnaire and academic documents at your own pace."
      highlights={SIGNUP_HIGHLIGHTS}
    >
      <SignUpCard />
    </AuthPageShell>
  );
}

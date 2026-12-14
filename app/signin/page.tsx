import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/AuthPageShell";
import { SignInCard } from "@/components/auth/SignInCard";
import { getScreenById } from "@/data/keigap";

const signInScreen = getScreenById("signin");

const ACCOUNT_BENEFITS = [
  "Resume saved membership drafts across personal details, academics, and documents",
  "Manage shortlisted overseas bachelor’s and master’s programmes",
  "Access Scholarships, Alumni Library, Community, and Mentors once approved",
] as const;

export const metadata: Metadata = {
  title: signInScreen.name,
  description: signInScreen.description,
};

export default function SignInPage() {
  return (
    <AuthPageShell
      eyebrow="Account access"
      title={signInScreen.title}
      description="Sign in to resume your saved application draft, or switch instantly with a sample account to preview applicant and permanent member views."
      highlights={ACCOUNT_BENEFITS}
    >
      <SignInCard />
    </AuthPageShell>
  );
}

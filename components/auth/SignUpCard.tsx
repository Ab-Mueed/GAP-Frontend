"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ActiveSessionCard } from "@/components/auth/ActiveSessionCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextInput } from "@/components/ui/FormField";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES } from "@/data/keigap";
import { saveSession, useSampleSession } from "@/lib/session";

type SignUpErrorKey = "name" | "email" | "password";
type SignUpErrors = Partial<Record<SignUpErrorKey, string>>;

/**
 * Student temporary-account registration card for /signup.
 * Completely separate from the volunteer mentor application (/mentors/apply).
 */
export function SignUpCard() {
  const router = useRouter();
  const activeSession = useSampleSession();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<SignUpErrors>({});

  if (activeSession) {
    return <ActiveSessionCard session={activeSession} />;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: SignUpErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedLocation = location.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.trim().length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    saveSession({
      id: "applicant-session",
      name: trimmedName,
      email: trimmedEmail,
      location: trimmedLocation || "Kashmir",
      tier: "Temporary applicant",
      summary: "Temporary student account ready for membership application.",
    });

    router.push(ROUTES.membership.application);
  }

  return (
    <Card
      padding="lg"
      className="w-full max-w-xl rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-28px_rgba(20,27,24,0.12)] lg:ml-auto"
    >
      <CardHeader>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Temporary account
        </p>
        <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
          Create your student account
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Save your membership application across steps while keeping your draft
          private.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="signup-name"
              label="Full name"
              required
              error={errors.name}
            >
              <TextInput
                id="signup-name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Amina Bhat"
                value={name}
                hasError={Boolean(errors.name)}
                onChange={(event) => {
                  setName(event.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
            </FormField>

            <FormField
              id="signup-location"
              label="Home city or district"
              hint="Optional"
            >
              <TextInput
                id="signup-location"
                name="location"
                placeholder="e.g. Srinagar"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </FormField>
          </div>

          <FormField
            id="signup-email"
            label="Email address"
            required
            error={errors.email}
          >
            <TextInput
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              hasError={Boolean(errors.email)}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
          </FormField>

          <FormField
            id="signup-password"
            label="Password"
            required
            hint="At least 6 characters"
            error={errors.password}
          >
            <TextInput
              id="signup-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              hasError={Boolean(errors.password)}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
            />
          </FormField>

          <div className="rounded-xl bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted">
            Once your temporary account is created, you&apos;ll continue
            directly to the 5-step permanent membership application.
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span>Create temporary account</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </form>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">Already have an account?</span>
        <Link
          href={ROUTES.signin}
          className="text-xs font-semibold text-foreground transition-colors hover:text-brand"
        >
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
}

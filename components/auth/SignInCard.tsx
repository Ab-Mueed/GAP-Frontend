"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ActiveSessionCard } from "@/components/auth/ActiveSessionCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextInput } from "@/components/ui/FormField";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, SAMPLE_ACCOUNTS } from "@/data/keigap";
import { saveSession, useSampleSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import type { SampleAccount } from "@/types/keigap";

/**
 * Editorial sign-in card supporting email/password sign-in as well as quick
 * prototype switching between Temporary applicant and Permanent member tiers.
 */
export function SignInCard() {
  const activeSession = useSampleSession();

  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    SAMPLE_ACCOUNTS[0].id
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  if (activeSession) {
    return <ActiveSessionCard session={activeSession} />;
  }

  const selectedSample: SampleAccount =
    SAMPLE_ACCOUNTS.find((account) => account.id === selectedSampleId) ??
    SAMPLE_ACCOUNTS[0];

  function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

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

    const displayName = trimmedEmail.split("@")[0] || "Applicant";
    saveSession({
      id: "email-session",
      name: displayName,
      email: trimmedEmail,
      location: "Kashmir",
      tier: "Temporary applicant",
      summary: "Signed in locally for this session.",
    });
  }

  return (
    <Card
      padding="lg"
      className="w-full max-w-xl rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-28px_rgba(20,27,24,0.12)] lg:ml-auto"
    >
      <CardHeader>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Sign in
        </p>
        <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
          Access your account
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Sign in with your email to resume your membership application or open
          unlocked member spaces.
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
          <FormField
            id="signin-email"
            label="Email address"
            required
            error={errors.email}
          >
            <TextInput
              id="signin-email"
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
            id="signin-password"
            label="Password"
            required
            error={errors.password}
          >
            <TextInput
              id="signin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="At least 6 characters"
              value={password}
              hasError={Boolean(errors.password)}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
            />
          </FormField>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span>Sign in</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </form>

        <div className="relative flex items-center">
          <div className="grow border-t border-border" />
          <span className="mx-3 shrink text-[11px] font-medium uppercase tracking-wider text-muted">
            Quick prototype access
          </span>
          <div className="grow border-t border-border" />
        </div>

        <div className="rounded-xl bg-surface-subtle p-4">
          <div
            role="radiogroup"
            aria-label="Choose a sample account"
            className="grid gap-2.5 sm:grid-cols-2"
          >
            {SAMPLE_ACCOUNTS.map((account) => {
              const isSelected = account.id === selectedSample.id;
              return (
                <button
                  key={account.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedSampleId(account.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-brand bg-surface shadow-2xs"
                      : "border-border bg-surface/65 hover:border-brand-border"
                  )}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                    {account.tier}
                  </span>
                  <span className="mt-1 text-sm font-medium text-foreground">
                    {account.name}
                  </span>
                  <span className="mt-0.5 text-xs text-muted">
                    {account.location}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => saveSession(selectedSample)}
            className="mt-3 w-full"
          >
            <span>Continue as {selectedSample.name}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Button>
        </div>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">New to keigap?</span>
        <Link
          href={ROUTES.signup}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-brand"
        >
          <span>Create temporary account</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextInput } from "@/components/ui/FormField";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { SAMPLE_ACCOUNTS, getScreenById } from "@/data/keigap";
import { clearSession, saveSession, useSampleSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import type { SampleAccount } from "@/types/keigap";

/**
 * Reusable sign-in card matching the Discover -> signin screen specification.
 * Supports sample account switching as well as email/password validation.
 */
export function SignInCard() {
  const signInScreen = getScreenById("signin");
  const activeSession = useSampleSession();

  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    SAMPLE_ACCOUNTS[0].id
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const selectedSample: SampleAccount =
    SAMPLE_ACCOUNTS.find((account) => account.id === selectedSampleId) ??
    SAMPLE_ACCOUNTS[0];

  function handleContinueSample() {
    saveSession(selectedSample);
  }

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
      summary: "Signed in locally for this prototype session.",
    });
  }

  if (activeSession) {
    return (
      <Card padding="lg" className="shadow-[0_24px_60px_-28px_rgba(20,27,24,0.16)]">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="brand">{activeSession.tier}</Badge>
            <span className="text-xs text-muted">{activeSession.location}</span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Signed in as {activeSession.name}
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            {activeSession.summary}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/65 p-4">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div className="text-xs leading-relaxed text-foreground/85">
              <p className="font-semibold text-foreground">
                Active session: {activeSession.email}
              </p>
              <p className="mt-1 text-muted">
                You can browse programmes, meet sample mentors, or start your
                membership application.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/#programmes" variant="primary" size="md">
              <span>Explore programmes</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <WelcomeTriggerButton variant="outline" size="md">
              Review study plans
            </WelcomeTriggerButton>
          </div>
        </CardContent>

        <CardFooter>
          <span className="text-xs text-muted">
            Prototype session stored in browser
          </span>
          <Button type="button" variant="ghost" size="sm" onClick={clearSession}>
            Sign out
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card padding="lg" className="shadow-[0_24px_60px_-28px_rgba(20,27,24,0.16)]">
      <CardHeader>
        <Badge variant="brand" className="w-fit">
          Discover · Account access
        </Badge>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {signInScreen.title}
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {signInScreen.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="rounded-2xl border border-brand-border bg-brand-soft/55 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Quick prototype access
            </p>
            <span className="text-xs text-muted">No password required</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Choose a sample account"
            className="mt-3 grid gap-2.5 sm:grid-cols-2"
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
                  <span className="text-xs font-semibold text-brand">
                    {account.tier}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-foreground">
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
            variant="primary"
            size="lg"
            onClick={handleContinueSample}
            className="mt-4 w-full"
          >
            <span>{signInScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative flex items-center py-1">
          <div className="grow border-t border-border" />
          <span className="mx-3 shrink text-xs font-medium text-muted">
            or sign in with email
          </span>
          <div className="grow border-t border-border" />
        </div>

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

          <Button type="submit" variant="outline" size="md" className="w-full">
            Sign in
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-muted">
          New to keigap? Create a temporary account first.
        </span>
        <WelcomeTriggerButton
          variant="ghost"
          size="sm"
          className="px-0 text-brand hover:bg-transparent hover:text-brand-hover"
        >
          <span>Explore application process</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </WelcomeTriggerButton>
      </CardFooter>
    </Card>
  );
}

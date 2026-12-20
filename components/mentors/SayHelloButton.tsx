"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockIcon,
  MessageCircleIcon,
} from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { ROUTES, getScreenById } from "@/data/keigap";
import { sendDirectMessage } from "@/lib/messages";
import { useSampleSession } from "@/lib/session";
import type { Mentor } from "@/types/keigap";

interface SayHelloButtonProps {
  mentor: Mentor;
  variant?: "hero" | "card";
}

/**
 * Interactive "Say hello" workflow on Mentor card & profile.
 * Respects membership gate rules: Permanent members can send a sample greeting;
 * visitors & temporary applicants see the member access gate with next steps.
 */
export function SayHelloButton({
  mentor,
  variant = "hero",
}: SayHelloButtonProps) {
  const mentorScreen = getScreenById("mentor");
  const gateScreen = getScreenById("member-gate");
  const session = useSampleSession();

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState(false);

  const isPermanentMember = session?.tier === "Permanent member";
  const isAtCapacity = mentor.capacity >= mentor.max;

  function handleOpen() {
    setError(undefined);
    setSent(false);
    setOpen(true);
  }

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (message.trim().length < 10) {
      setError("Write a brief introduction (at least 10 characters).");
      return;
    }
    sendDirectMessage(
      mentor.id,
      message.trim(),
      session?.name ?? "Permanent member"
    );
    setSent(true);
  }

  return (
    <>
      {variant === "card" ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleOpen}
          className="h-9 px-3.5 text-xs font-medium"
        >
          <span>{mentorScreen.cta}</span>
          <MessageCircleIcon className="h-3.5 w-3.5 text-muted" />
        </Button>
      ) : (
        <Button type="button" variant="primary" size="lg" onClick={handleOpen}>
          <span>{mentorScreen.cta}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      )}

      {open ? (
        <Dialog
          open
          onClose={() => setOpen(false)}
          size="md"
          eyebrow={
            <Badge variant={isPermanentMember ? "brand" : "neutral"}>
              {isPermanentMember ? (
                <span>Permanent member · Sample message</span>
              ) : (
                <>
                  <LockIcon className="h-3 w-3 text-brand" />
                  <span>{gateScreen.name}</span>
                </>
              )}
            </Badge>
          }
          title={
            isPermanentMember
              ? `Say hello to ${mentor.name}`
              : gateScreen.title
          }
          description={
            isPermanentMember
              ? `Send a prototype introduction to ${mentor.name} (${mentor.university}). Messages stay on your device and contact nobody.`
              : gateScreen.description
          }
          footer={
            isPermanentMember ? (
              sent ? (
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <ButtonLink
                    href={ROUTES.messages}
                    variant="outline"
                    size="md"
                    onClick={() => setOpen(false)}
                  >
                    <span>Open Private messages</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </ButtonLink>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => setOpen(false)}
                  >
                    Done
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    form="say-hello-form"
                    variant="primary"
                    size="md"
                  >
                    <span>Send message</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                </div>
              )
            ) : (
              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <ButtonLink href="/signin" variant="outline" size="md">
                  Sign in with sample member
                </ButtonLink>
                <WelcomeTriggerButton
                  variant="primary"
                  size="md"
                  onBeforeOpen={() => setOpen(false)}
                >
                  <span>{gateScreen.cta}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </WelcomeTriggerButton>
              </div>
            )
          }
        >
          {isPermanentMember ? (
            sent ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft/70 p-4">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Sample greeting recorded
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      In this prototype, messages stay local on your device and
                      do not contact anyone externally.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-background p-4 text-sm text-foreground/90">
                  {message}
                </div>
              </div>
            ) : (
              <form
                id="say-hello-form"
                onSubmit={handleSend}
                noValidate
                className="space-y-4"
              >
                {isAtCapacity ? (
                  <div className="rounded-2xl border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted">
                    Note: {mentor.name}&apos;s sample cohort is currently at
                    capacity ({mentor.capacity}/{mentor.max}). You can still
                    preview sending a greeting here.
                  </div>
                ) : null}

                <FormField
                  id="say-hello-message"
                  label="Your introduction"
                  required
                  hint="Share your intended degree, subject, and a focused question."
                  error={error}
                >
                  <TextareaInput
                    id="say-hello-message"
                    value={message}
                    hasError={Boolean(error)}
                    placeholder={`Hi ${mentor.name.split(" ")[0]}, I am exploring ${mentor.subject} programmes in ${mentor.country} and would appreciate advice on shortlisting...`}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setError(undefined);
                    }}
                  />
                </FormField>
              </form>
            )
          ) : (
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                You can read mentor backgrounds freely while exploring keigap.
                Direct member-to-member contact unlocks once your membership
                application is approved.
              </p>
              <div className="rounded-2xl border border-brand-border bg-brand-soft/55 p-4 text-xs text-foreground/85">
                <span className="font-semibold text-brand">Prototype tip:</span>{" "}
                On the Sign in page, choose{" "}
                <span className="font-semibold">Tariq Lone (Permanent member)</span>{" "}
                to preview sending a sample greeting right away.
              </div>
            </div>
          )}
        </Dialog>
      ) : null}
    </>
  );
}

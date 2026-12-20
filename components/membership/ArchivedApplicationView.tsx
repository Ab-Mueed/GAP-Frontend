"use client";

import { useSyncExternalStore } from "react";
import { ReapplyButton } from "@/components/membership/ReapplyButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  BookOpenIcon,
  CheckCircleIcon,
  LockIcon,
} from "@/components/ui/Icons";
import {
  EVIDENCE_RETENTION_DAYS,
  FIELD_LABELS,
  ROUTES,
  SAMPLE_ARCHIVED_APPLICATION,
} from "@/data/keigap";

const DAY_MS = 24 * 60 * 60 * 1000;

let clientNow: number | null = null;
const noopSubscribe = () => () => {};

/** Page-load time on the client, read once so renders stay stable. */
function getClientNow(): number {
  if (clientNow === null) clientNow = Date.now();
  return clientNow;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, { dateStyle: "medium" });
}

/**
 * Archived application view: the decision and reviewer feedback, how long
 * rejected evidence is kept, what to revise, and the reapply action.
 */
export function ArchivedApplicationView() {
  const attempt = SAMPLE_ARCHIVED_APPLICATION;
  // Dates depend on the visitor's clock and locale, so they are only shown
  // on the client (null during SSR keeps server and client markup identical).
  const now = useSyncExternalStore(noopSubscribe, getClientNow, () => null);
  const decidedAt =
    now === null ? null : new Date(now - attempt.decidedDaysAgo * DAY_MS);
  const deletesAt = decidedAt
    ? new Date(decidedAt.getTime() + EVIDENCE_RETENTION_DAYS * DAY_MS)
    : null;
  const daysLeft = Math.max(
    0,
    EVIDENCE_RETENTION_DAYS - attempt.decidedDaysAgo
  );

  const previousDetails = [
    { label: FIELD_LABELS.name, value: attempt.aboutYou.name },
    { label: FIELD_LABELS.location, value: attempt.aboutYou.location },
    { label: FIELD_LABELS.degree, value: attempt.aboutYou.degree },
    { label: FIELD_LABELS.subject, value: attempt.aboutYou.subject },
    {
      label: FIELD_LABELS.countries,
      value: attempt.aboutYou.countries.join(", "),
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-6">
        <Card padding="lg">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">Archived · Attempt {attempt.attempt}</Badge>
            <Badge variant="outline">Fictional example</Badge>
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {attempt.decision}
          </h2>
          <p className="mt-1 text-xs text-muted">
            {decidedAt ? `Decided on ${formatDate(decidedAt)} · ` : ""}
            {attempt.reviewer}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">
            {attempt.summary}
          </p>

          <div className="mt-5 rounded-2xl border border-border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Reasons for the decision
            </p>
            <ul className="mt-3 space-y-2">
              {attempt.reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                  />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            What to revise before you reapply
          </h2>
          <ol className="mt-4 space-y-3">
            {attempt.revisions.map((revision, index) => (
              <li key={revision} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">
                  {revision}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-sm font-medium text-foreground">
              Your new application starts with these details
            </p>
            <dl className="mt-3 grid gap-3 rounded-2xl border border-border bg-background p-4 sm:grid-cols-2">
              {previousDetails.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-muted">{item.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">
              You can change any of them. Academic results, written answers
              and documents start fresh.
            </p>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <ButtonLink
              href={ROUTES.membership.status}
              variant="outline"
              size="md"
            >
              Application status
            </ButtonLink>
            <ReapplyButton />
          </div>
        </Card>
      </div>

      <aside className="space-y-6">
        <Card padding="md">
          <div className="flex items-start gap-2.5">
            <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Evidence retention
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Evidence from a rejected application is kept for{" "}
                {EVIDENCE_RETENTION_DAYS} days, then permanently deleted. It
                is not reused for your new attempt.
              </p>
            </div>
          </div>

          <ul className="mt-4 space-y-2.5">
            {attempt.evidence.map((file) => (
              <li
                key={file.name}
                className="rounded-xl border border-border bg-background p-3"
              >
                <p className="truncate text-sm font-medium text-foreground">
                  {file.name}
                </p>
                <p className="mt-0.5 text-xs text-muted">{file.kind}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl bg-surface-subtle px-3 py-2.5 text-xs text-foreground/85">
            <span className="font-semibold text-foreground">
              {daysLeft} days left
            </span>
            {deletesAt ? ` · deleted on ${formatDate(deletesAt)}` : ""}
          </div>
        </Card>

        <Card padding="md" className="bg-surface-subtle/65">
          <div className="flex items-start gap-2.5">
            <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-medium text-foreground">
                A decision is not final.
              </span>{" "}
              You can apply again whenever your results or documents change.
            </p>
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-start gap-2.5">
            <BookOpenIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div>
              <p className="text-sm leading-relaxed text-muted">
                Approval requires a verified academic percentage of at least
                75%.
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
    </div>
  );
}

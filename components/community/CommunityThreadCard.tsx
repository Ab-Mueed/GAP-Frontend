"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import { ArrowRightIcon, MapPinIcon, UsersIcon } from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";
import { addCommunityReply } from "@/lib/community";
import { useSampleSession } from "@/lib/session";
import { getInitials } from "@/lib/utils";
import type { CommunityThread } from "@/types/keigap";

interface CommunityThreadCardProps {
  thread: CommunityThread;
}

/**
 * Reusable Community Q&A discussion card with inline expandable replies
 * and quick reply posting (prototype-persisted in browser storage).
 */
export function CommunityThreadCard({ thread }: CommunityThreadCardProps) {
  const threadScreen = getScreenById("thread");
  const session = useSampleSession();

  const [expanded, setExpanded] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replyError, setReplyError] = useState<string | undefined>();

  function handleReplySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (replyText.trim().length < 6) {
      setReplyError("Write a helpful reply (at least 6 characters).");
      return;
    }

    addCommunityReply(thread.id, {
      author: session?.name ?? "Permanent member",
      role: session?.tier ?? "Permanent member",
      body: replyText.trim(),
    });
    setReplyText("");
    setReplyError(undefined);
    setExpanded(true);
  }

  return (
    <Card padding="lg" interactive>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{thread.topic}</Badge>
            <Badge variant="neutral">{thread.degree}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <MapPinIcon className="h-3.5 w-3.5" />
              {thread.country}
            </span>
          </div>
          <span className="text-xs text-muted">{thread.createdAt}</span>
        </div>

        <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {thread.title}
        </h2>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {thread.body}
        </p>

        {expanded ? (
          <div className="space-y-4 border-t border-border pt-4">
            {thread.replies.length > 0 ? (
              <ul className="space-y-3">
                {thread.replies.map((reply) => (
                  <li
                    key={reply.id}
                    className="rounded-2xl border border-border bg-surface-subtle/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                          {getInitials(reply.author)}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {reply.author}
                          </p>
                          <p className="text-[11px] text-muted">{reply.role}</p>
                        </div>
                      </div>
                      <span className="text-[11px] text-muted">
                        {reply.createdAt}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/90">
                      {reply.body}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">
                No replies yet. Be the first member to share practical guidance.
              </p>
            )}

            <form
              onSubmit={handleReplySubmit}
              noValidate
              className="space-y-3 rounded-2xl border border-border bg-background p-4"
            >
              <FormField
                id={`reply-${thread.id}`}
                label={threadScreen.title}
                hint={threadScreen.description}
                error={replyError}
              >
                <TextareaInput
                  id={`reply-${thread.id}`}
                  rows={2}
                  value={replyText}
                  hasError={Boolean(replyError)}
                  placeholder="Share your experience without personal phone numbers or private IDs..."
                  onChange={(event) => {
                    setReplyText(event.target.value);
                    if (replyError) setReplyError(undefined);
                  }}
                />
              </FormField>
              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="sm">
                  <span>{threadScreen.cta}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Button>
              </div>
            </form>
          </div>
        ) : null}
      </CardContent>

      <CardFooter>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-subtle text-[11px] font-semibold text-foreground">
            {getInitials(thread.author)}
          </span>
          <span>Posted by {thread.author}</span>
        </div>

        <Button
          type="button"
          variant={expanded ? "secondary" : "outline"}
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <UsersIcon className="h-3.5 w-3.5" />
          <span>
            {expanded
              ? "Hide discussion"
              : `Replies (${thread.replies.length})`}
          </span>
        </Button>
      </CardFooter>
    </Card>
  );
}

"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, TextareaInput } from "@/components/ui/FormField";
import { ArrowRightIcon, UsersIcon } from "@/components/ui/Icons";
import { MENTORS, ROUTES, getScreenById } from "@/data/keigap";
import {
  resetConversations,
  sendDirectMessage,
  useConversations,
} from "@/lib/messages";
import { useSampleSession } from "@/lib/session";
import { cn, getInitials } from "@/lib/utils";

/**
 * Two-pane prototype messaging workspace for /messages.
 * Derives mentor contacts directly from MENTORS and stores messages locally.
 */
export function PrivateMessagesWorkspace() {
  const messagesScreen = getScreenById("messages");
  const session = useSampleSession();
  const conversations = useConversations();

  const [selectedMentorId, setSelectedMentorId] = useState<string>(
    MENTORS[0].id
  );
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | undefined>();

  const activeMentor = useMemo(
    () =>
      MENTORS.find((mentor) => mentor.id === selectedMentorId) ?? MENTORS[0],
    [selectedMentorId]
  );

  const activeConversation = useMemo(
    () =>
      conversations.find((item) => item.mentorId === activeMentor.id) ?? {
        mentorId: activeMentor.id,
        messages: [],
      },
    [conversations, activeMentor.id]
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.trim().length < 2) {
      setError("Write a short message before sending.");
      return;
    }

    sendDirectMessage(
      activeMentor.id,
      draft.trim(),
      session?.name ?? "Permanent member"
    );
    setDraft("");
    setError(undefined);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <Card padding="md" className="space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Fictional conversations
              </h2>
              <p className="text-xs text-muted">
                Stays on your device only
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetConversations}
            >
              Reset
            </Button>
          </div>

          <ul className="space-y-2">
            {MENTORS.map((mentor) => {
              const thread = conversations.find(
                (item) => item.mentorId === mentor.id
              );
              const messageCount = thread?.messages.length ?? 0;
              const lastMessage =
                messageCount > 0
                  ? thread?.messages[messageCount - 1]?.body
                  : mentor.bio;
              const isSelected = mentor.id === activeMentor.id;

              return (
                <li key={mentor.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMentorId(mentor.id);
                      setError(undefined);
                    }}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors cursor-pointer",
                      isSelected
                        ? "border-brand-border bg-brand-soft/60"
                        : "border-border bg-background hover:border-brand-border/60"
                    )}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand ring-1 ring-brand-border">
                      {getInitials(mentor.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {mentor.name}
                        </p>
                        <Badge variant={isSelected ? "brand" : "neutral"}>
                          {messageCount}
                        </Badge>
                      </div>
                      <p className="truncate text-xs text-muted">
                        {mentor.university} · {mentor.country}
                      </p>
                      <p className="mt-1 line-clamp-1 text-xs text-muted/90">
                        {lastMessage}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      </aside>

      <div className="lg:col-span-8">
        <Card padding="none" className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/70 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand ring-1 ring-brand-border">
                {getInitials(activeMentor.name)}
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  {activeMentor.name}
                </h2>
                <p className="text-xs text-muted">
                  {activeMentor.degree} · {activeMentor.subject} ·{" "}
                  {activeMentor.university}
                </p>
              </div>
            </div>

            <ButtonLink
              href={ROUTES.member.mentorProfile(activeMentor.id)}
              variant="outline"
              size="sm"
            >
              <span>View profile</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>

          <div className="min-h-[280px] space-y-4 bg-surface-subtle/35 p-6">
            {activeConversation.messages.length === 0 ? (
              <EmptyState
                icon={<UsersIcon className="h-5 w-5" />}
                title={`Start a sample chat with ${activeMentor.name}`}
                description="Send a local message below to test a conversation about programmes, shortlisting, or preparation."
                className="bg-surface py-10"
              />
            ) : (
              activeConversation.messages.map((msg) => {
                const isMember = msg.sender === "member";
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col",
                      isMember ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-lg rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        isMember
                          ? "bg-brand text-white"
                          : "border border-border bg-surface text-foreground"
                      )}
                    >
                      <p>{msg.body}</p>
                    </div>
                    <span className="mt-1 text-[11px] text-muted">
                      {msg.authorName} · {msg.timestamp}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-3 border-t border-border bg-surface p-5"
          >
            <FormField
              id="private-message-input"
              label={`Message ${activeMentor.name}`}
              hint={messagesScreen.description}
              error={error}
            >
              <TextareaInput
                id="private-message-input"
                rows={3}
                value={draft}
                hasError={Boolean(error)}
                placeholder={`Write a sample message to ${activeMentor.name.split(" ")[0]}...`}
                onChange={(event) => {
                  setDraft(event.target.value);
                  if (error) setError(undefined);
                }}
              />
            </FormField>

            <div className="flex items-center justify-end">
              <Button type="submit" variant="primary" size="md">
                <span>{messagesScreen.cta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

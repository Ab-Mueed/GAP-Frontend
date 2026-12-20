import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { LockIcon, MapPinIcon, UsersIcon } from "@/components/ui/Icons";
import { SAMPLE_COMMUNITY_THREADS } from "@/data/keigap";

/**
 * Locked preview shown under the Community gate so applicants see
 * a glimpse of topic discussions unlocked upon permanent membership approval.
 */
export function CommunityGlimpse() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-1 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            What unlocks upon approval
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-foreground">
            A glimpse of member discussions
          </h3>
        </div>
        <p className="text-xs text-muted">
          Become a permanent member to read full replies and ask questions
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {SAMPLE_COMMUNITY_THREADS.map((thread) => (
          <Card
            key={thread.id}
            padding="md"
            className="bg-surface/75 opacity-90"
          >
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="brand">{thread.topic}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {thread.country}
                </span>
              </div>
              <h4 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                {thread.title}
              </h4>
            </CardHeader>

            <CardContent className="mt-1.5">
              <p className="text-xs text-muted">
                {thread.degree} ·{" "}
                <span className="inline-flex items-center gap-1">
                  <UsersIcon className="h-3 w-3" />
                  {thread.replies.length}{" "}
                  {thread.replies.length === 1 ? "reply" : "replies"}
                </span>
              </p>
            </CardContent>

            <CardFooter>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                <LockIcon className="h-3.5 w-3.5 text-brand/80" />
                <span>Permanent members only</span>
              </span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

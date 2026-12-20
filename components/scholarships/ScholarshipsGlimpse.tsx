import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { AwardIcon, LockIcon } from "@/components/ui/Icons";
import { SCHOLARSHIPS } from "@/data/keigap";

/**
 * Locked preview shown under the Scholarships gate so applicants see
 * a glimpse of the official funding directories unlocked upon approval.
 */
export function ScholarshipsGlimpse() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-1 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            What unlocks upon approval
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-foreground">
            A glimpse of curated scholarship directories
          </h3>
        </div>
        <p className="text-xs text-muted">
          Become a permanent member to access direct links and checklists
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SCHOLARSHIPS.map((scholarship) => (
          <Card
            key={scholarship.name}
            padding="md"
            className="bg-surface/75 opacity-90"
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <AwardIcon className="h-4 w-4" />
                </span>
                <Badge variant="neutral">{scholarship.country}</Badge>
              </div>
              <h4 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                {scholarship.name}
              </h4>
            </CardHeader>

            <CardContent className="mt-1.5">
              <p className="text-xs leading-relaxed text-muted sm:text-sm">
                {scholarship.description}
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

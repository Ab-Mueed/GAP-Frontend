import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";

const PREVIEW_SPACES = [
  {
    screenId: "guide",
    icon: <CheckCircleIcon className="h-4 w-4" />,
  },
  {
    screenId: "alumni",
    icon: <BookOpenIcon className="h-4 w-4" />,
  },
  {
    screenId: "compare",
    icon: <CompassIcon className="h-4 w-4" />,
  },
] as const;

/**
 * Locked preview shown under the Resources gate so applicants see
 * the toolkit, Alumni Library, and 8-step guide unlocked upon approval.
 */
export function ResourcesGlimpse() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            What unlocks upon approval
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-foreground">
            A glimpse of resources &amp; alumni guides
          </h3>
        </div>
        <p className="text-xs text-muted">
          Become a permanent member to unlock the interactive toolkit and full journeys
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {PREVIEW_SPACES.map(({ screenId, icon }) => {
          const screen = getScreenById(screenId);
          return (
            <Card
              key={screen.id}
              padding="md"
              className="bg-surface/75 opacity-90"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {icon}
                  </span>
                  <Badge variant="neutral">{screen.group}</Badge>
                </div>
                <h4 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                  {screen.name}
                </h4>
              </CardHeader>

              <CardContent className="mt-1.5">
                <p className="text-xs leading-relaxed text-muted sm:text-sm">
                  {screen.description}
                </p>
              </CardContent>

              <CardFooter>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <LockIcon className="h-3.5 w-3.5 text-brand/80" />
                  <span>Permanent members only</span>
                </span>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

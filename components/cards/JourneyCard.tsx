import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { BookOpenIcon, MapPinIcon } from "@/components/ui/Icons";
import type { Journey } from "@/types/keigap";

interface JourneyCardProps {
  journey: Journey;
}

/**
 * Reusable Alumni Library journey card highlighting consistent structured sections.
 */
export function JourneyCard({ journey }: JourneyCardProps) {
  return (
    <Card interactive>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="brand">{journey.degree}</Badge>
          <span className="text-xs font-medium text-muted">
            {journey.intake}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          {journey.title}
        </h3>
        <p className="text-xs font-medium text-muted">
          {journey.university} · {journey.subject}
        </p>
      </CardHeader>

      <CardContent className="space-y-3 text-sm">
        <div className="rounded-xl bg-surface-subtle p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
            Starting point
          </p>
          <p className="mt-1 leading-relaxed text-foreground/90">
            {journey.background}
          </p>
        </div>

        <div className="rounded-xl border border-border p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Lessons and advice
          </p>
          <p className="mt-1 leading-relaxed text-muted">{journey.lessons}</p>
        </div>
      </CardContent>

      <CardFooter>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <MapPinIcon className="h-3.5 w-3.5" />
          {journey.country}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand">
          <BookOpenIcon className="h-3.5 w-3.5" />
          {journey.author}
        </span>
      </CardFooter>
    </Card>
  );
}

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { ArrowUpRightIcon, AwardIcon } from "@/components/ui/Icons";
import type { Scholarship } from "@/types/keigap";

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

/**
 * Reusable funding card linking approved permanent members directly to
 * official scholarship portals.
 */
export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
            <AwardIcon className="h-4 w-4" />
          </span>
          <Badge variant="neutral">{scholarship.country}</Badge>
        </div>
        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {scholarship.name}
        </h3>
      </CardHeader>

      <CardContent className="mt-1.5">
        <p className="text-sm leading-relaxed text-muted">
          {scholarship.description}
        </p>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">Official provider</span>
        <a
          href={scholarship.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-brand transition-colors hover:text-brand-hover"
        >
          <span>Visit official website</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </CardFooter>
    </Card>
  );
}

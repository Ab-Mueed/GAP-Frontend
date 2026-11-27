import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { AwardIcon, ExternalLinkIcon } from "@/components/ui/Icons";
import type { Scholarship } from "@/types/keigap";

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

/**
 * Reusable funding card linking students directly to official scholarship portals.
 */
export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <AwardIcon className="h-4 w-4" />
          </span>
          <Badge variant="neutral">{scholarship.country}</Badge>
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          {scholarship.name}
        </h3>
      </CardHeader>

      <CardContent className="mt-2">
        <p className="text-sm leading-relaxed text-muted">
          {scholarship.description}
        </p>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">Official provider</span>
        <ButtonLink href={scholarship.url} external variant="secondary" size="sm">
          <span>Visit official website</span>
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}

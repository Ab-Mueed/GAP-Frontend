import { SaveProgramButton } from "@/components/programs/SaveProgramButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import {
  ExternalLinkIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import type { Program } from "@/types/keigap";

interface ProgramCardProps {
  program: Program;
}

/**
 * Reusable university programme card shared across the homepage preview,
 * programme search, and saved shortlist views.
 */
export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{program.degree}</Badge>
            <span className="text-xs font-medium text-muted">
              {program.subject}
            </span>
          </div>
          <SaveProgramButton
            programId={program.id}
            programName={`${program.name} at ${program.university}`}
          />
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          {program.name}
        </h3>
      </CardHeader>

      <CardContent className="mt-3 space-y-2 text-sm text-muted">
        <p className="flex items-center gap-2 font-medium text-foreground/90">
          <GraduationCapIcon className="h-4 w-4 shrink-0 text-brand" />
          <span>{program.university}</span>
        </p>
        <p className="flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 shrink-0 text-muted" />
          <span>{program.country}</span>
        </p>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-muted">Illustrative starting point</span>
        <ButtonLink
          href={program.url}
          external
          variant="outline"
          size="sm"
          aria-label={`Visit official ${program.university} website`}
        >
          <span>University website</span>
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}

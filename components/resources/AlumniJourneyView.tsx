import { JourneyCard } from "@/components/cards/JourneyCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  BookOpenIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/Section";
import {
  FIELD_LABELS,
  JOURNEY_SECTIONS,
  ROUTES,
  getRelatedJourneys,
  getScreenById,
} from "@/data/keigap";
import type { Journey, JourneySectionKey } from "@/types/keigap";

interface AlumniJourneyViewProps {
  journey: Journey;
}

/**
 * Renders all 8 structured sections of an Alumni Library contribution
 * plus summary metadata and related journeys.
 */
export function AlumniJourneyView({ journey }: AlumniJourneyViewProps) {
  const storyScreen = getScreenById("story");
  const sectionEntries = Object.entries(JOURNEY_SECTIONS) as [
    JourneySectionKey,
    string,
  ][];
  const otherJourneys = getRelatedJourneys(journey);

  const summaryRows = [
    { label: FIELD_LABELS.university, value: journey.university },
    { label: FIELD_LABELS.country, value: journey.country },
    { label: FIELD_LABELS.degree, value: journey.degree },
    { label: FIELD_LABELS.subject, value: journey.subject },
  ] as const;

  return (
    <div className="space-y-14">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {sectionEntries.map(([key, label], index) => (
            <Card key={key} padding="lg">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Section {String(index + 1).padStart(2, "0")}
                </span>
                <Badge variant="neutral">{label}</Badge>
              </div>
              <h2 className="mt-2.5 text-lg font-semibold tracking-tight text-foreground">
                {label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {journey[key]}
              </p>
            </Card>
          ))}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          <Card padding="lg">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpenIcon className="h-4 w-4 text-brand" />
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {storyScreen.name}
                </p>
              </div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Contribution overview
              </h2>
            </CardHeader>
            <CardContent className="mt-4 space-y-4">
              <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                {summaryRows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-1.5 border-t border-border pt-4 text-xs text-muted">
                <p className="flex items-center gap-2 font-medium text-foreground/90">
                  <GraduationCapIcon className="h-4 w-4 shrink-0 text-brand" />
                  <span>{journey.author}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-muted" />
                  <span>{journey.intake}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <ButtonLink
                  href={ROUTES.compare}
                  variant="primary"
                  size="md"
                >
                  <span>{storyScreen.cta}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={ROUTES.guide} variant="outline" size="md">
                  Open 8-step checklist
                </ButtonLink>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <div className="border-t border-border pt-12">
        <SectionHeader
          eyebrow="More in the library"
          title="Explore other sample journeys"
          action={
            <ButtonLink href={ROUTES.alumni} variant="outline" size="sm">
              <span>All journeys</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {otherJourneys.map((item) => (
            <JourneyCard key={item.id} journey={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

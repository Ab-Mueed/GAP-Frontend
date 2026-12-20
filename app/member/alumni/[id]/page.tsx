import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { AlumniJourneyView } from "@/components/resources/AlumniJourneyView";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JOURNEYS, ROUTES, getJourneyById, getScreenById } from "@/data/keigap";

const storyScreen = getScreenById("story");

export function generateStaticParams() {
  return JOURNEYS.map((journey) => ({ id: journey.id }));
}

export async function generateMetadata(
  props: PageProps<"/member/alumni/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const journey = getJourneyById(id);

  if (!journey) {
    return { title: storyScreen.name };
  }

  return {
    title: journey.title,
    description: storyScreen.description,
  };
}

export default async function AlumniJourneyPage(
  props: PageProps<"/member/alumni/[id]">
) {
  const { id } = await props.params;
  const journey = getJourneyById(id);

  if (!journey) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`${storyScreen.group} · ${storyScreen.name}`}
        title={journey.title}
        description={storyScreen.description}
        breadcrumbs={[
          { label: "Resources", href: ROUTES.resources },
          { label: "Alumni Library", href: ROUTES.alumni },
          { label: journey.title },
        ]}
        meta={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <GraduationCapIcon className="h-4 w-4 text-brand" />
              {journey.university}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-muted/80" />
              {journey.country} · {journey.subject}
            </span>
            <Badge variant="neutral">{journey.degree}</Badge>
            <Badge variant="outline">{journey.intake}</Badge>
          </div>
        }
        actions={
          <>
            <ButtonLink href={ROUTES.compare} variant="primary" size="md">
              <span>{storyScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink href={ROUTES.alumni} variant="outline" size="md">
              Back to library
            </ButtonLink>
          </>
        }
      />

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={storyScreen.name}>
          <AlumniJourneyView journey={journey} />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

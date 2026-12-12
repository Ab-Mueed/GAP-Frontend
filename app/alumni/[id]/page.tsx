import type { Metadata } from "next";
import Link from "next/link";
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
import { Section } from "@/components/ui/Section";
import { JOURNEYS, getJourneyById, getScreenById } from "@/data/keigap";

const storyScreen = getScreenById("story");

export function generateStaticParams() {
  return JOURNEYS.map((journey) => ({ id: journey.id }));
}

export async function generateMetadata(
  props: PageProps<"/alumni/[id]">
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
  props: PageProps<"/alumni/[id]">
) {
  const { id } = await props.params;
  const journey = getJourneyById(id);

  if (!journey) {
    notFound();
  }

  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-muted"
        >
          <Link href="/resources" className="transition-colors hover:text-brand">
            Resources
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/alumni" className="transition-colors hover:text-brand">
            Alumni Library
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{journey.title}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="brand">
                {storyScreen.group} · {storyScreen.name}
              </Badge>
              <Badge variant="neutral">{journey.degree}</Badge>
              <Badge variant="outline">{journey.intake}</Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {journey.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-medium text-foreground/90">
                <GraduationCapIcon className="h-4 w-4 text-brand" />
                {journey.university}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-muted" />
                {journey.country} · {journey.subject}
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {storyScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink
              href="/resources#compare-journeys"
              variant="primary"
              size="md"
            >
              <span>{storyScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/alumni" variant="outline" size="md">
              Back to library
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={storyScreen.name}>
          <AlumniJourneyView journey={journey} />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

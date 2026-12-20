import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MentorCard } from "@/components/cards/MentorCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { ProgramOverviewSection } from "@/components/programs/ProgramOverviewSection";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  PROGRAMS,
  ROUTES,
  getProgramById,
  getRelatedMentorsForProgram,
  getRelatedPrograms,
  getScreenById,
} from "@/data/keigap";

const programScreen = getScreenById("program");

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ id: program.id }));
}

export async function generateMetadata(
  props: PageProps<"/programs/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const program = getProgramById(id);

  if (!program) {
    return { title: programScreen.name };
  }

  return {
    title: `${program.name} — ${program.university}`,
    description: programScreen.description,
  };
}

export default async function ProgramOverviewPage(
  props: PageProps<"/programs/[id]">
) {
  const { id } = await props.params;
  const program = getProgramById(id);

  if (!program) {
    notFound();
  }

  const relatedMentors = getRelatedMentorsForProgram(program);
  const relatedPrograms = getRelatedPrograms(program);

  return (
    <>
      <ProgramOverviewSection program={program} />

      <Section tone="subtle">
        <SectionHeader
          eyebrow="People who have been there"
          title="Mentors with related experience"
          description="Sample mentor profiles matching this degree level, subject area, or destination."
          action={
            <ButtonLink href={ROUTES.member.mentors} variant="outline" size="sm">
              <span>Mentor directory</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          }
        />
        <MemberSpaceGate spaceName="Mentor directory">
          <div className="grid gap-6 md:grid-cols-3">
            {relatedMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </MemberSpaceGate>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Continue exploring"
          title="Other illustrative starting points"
          action={
            <ButtonLink href={ROUTES.programs} variant="outline" size="sm">
              <span>All programmes</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPrograms.map((item) => (
            <ProgramCard key={item.id} program={item} />
          ))}
        </div>
      </Section>
    </>
  );
}

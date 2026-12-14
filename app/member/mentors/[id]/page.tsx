import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MentorCard } from "@/components/cards/MentorCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { MentorProfileSection } from "@/components/mentors/MentorProfileSection";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  MENTORS,
  ROUTES,
  getMentorById,
  getRelatedMentors,
  getRelatedProgramsForMentor,
  getScreenById,
} from "@/data/keigap";

const mentorScreen = getScreenById("mentor");

export function generateStaticParams() {
  return MENTORS.map((mentor) => ({ id: mentor.id }));
}

export async function generateMetadata(
  props: PageProps<"/member/mentors/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const mentor = getMentorById(id);

  if (!mentor) {
    return { title: mentorScreen.name };
  }

  return {
    title: `${mentor.name} — ${mentor.university}`,
    description: mentorScreen.description,
  };
}

export default async function MemberMentorProfilePage(
  props: PageProps<"/member/mentors/[id]">
) {
  const { id } = await props.params;
  const mentor = getMentorById(id);

  if (!mentor) {
    notFound();
  }

  const relatedPrograms = getRelatedProgramsForMentor(mentor);
  const otherMentors = getRelatedMentors(mentor);

  return (
    <Section className="pt-8 pb-16">
      <MemberSpaceGate spaceName={mentorScreen.name}>
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <MentorProfileSection mentor={mentor} />

          <Section tone="subtle">
            <SectionHeader
              eyebrow="Matching starting points"
              title="Related overseas programmes"
              description="Illustrative programme options aligned with this mentor’s country, degree level, or subject area."
              action={
                <ButtonLink href={ROUTES.programs} variant="outline" size="sm">
                  <span>Explore programmes</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </ButtonLink>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </Section>

          <Section>
            <SectionHeader
              eyebrow="More connections"
              title="Other mentors in the directory"
              action={
                <ButtonLink
                  href={ROUTES.member.mentors}
                  variant="outline"
                  size="sm"
                >
                  <span>All mentors</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </ButtonLink>
              }
            />
            <div className="grid gap-6 md:grid-cols-2">
              {otherMentors.map((item) => (
                <MentorCard key={item.id} mentor={item} />
              ))}
            </div>
          </Section>
        </div>
      </MemberSpaceGate>
    </Section>
  );
}

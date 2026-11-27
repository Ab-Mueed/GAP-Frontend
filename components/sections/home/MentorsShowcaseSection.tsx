import { MentorCard } from "@/components/cards/MentorCard";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { MENTORS, getScreenById } from "@/data/keigap";

/**
 * Mentor directory showcase highlighting sample student and alumni mentors.
 */
export function MentorsShowcaseSection() {
  const mentorsScreen = getScreenById("mentors");

  return (
    <Section id="mentors" tone="subtle">
      <SectionHeader
        eyebrow="Discover · Mentors"
        title={mentorsScreen.title}
        description={mentorsScreen.description}
        action={
          <ButtonLink href="#membership-cta" variant="outline" size="md">
            <span>{mentorsScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        {MENTORS.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} />
        ))}
      </div>
    </Section>
  );
}

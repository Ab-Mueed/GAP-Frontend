import type { Metadata } from "next";
import { MentorDirectoryExplorer } from "@/components/mentors/MentorDirectoryExplorer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { getScreenById } from "@/data/keigap";

const mentorsScreen = getScreenById("mentors");

export const metadata: Metadata = {
  title: mentorsScreen.name,
  description: mentorsScreen.description,
};

export default function MentorsPage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              Discover · {mentorsScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {mentorsScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {mentorsScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WelcomeTriggerButton variant="primary" size="md">
              <span>{mentorsScreen.cta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
            <ButtonLink href="/programs" variant="outline" size="md">
              Find programmes
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MentorDirectoryExplorer />
      </Section>
    </>
  );
}

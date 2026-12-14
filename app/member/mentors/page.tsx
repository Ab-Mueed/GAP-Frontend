import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { MentorDirectoryExplorer } from "@/components/mentors/MentorDirectoryExplorer";
import { Container } from "@/components/ui/Container";
import { getScreenById } from "@/data/keigap";

const mentorsScreen = getScreenById("mentors");

export const metadata: Metadata = {
  title: mentorsScreen.name,
  description: mentorsScreen.description,
};

export default function MemberMentorsPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            People make the difference
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {mentorsScreen.title}
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
            Meet students and alumni who choose to share their experience.
            Profiles are self-reported, ask about their background before
            sharing personal documents.
          </p>
        </div>

        <div className="mt-8">
          <MemberSpaceGate spaceName={mentorsScreen.name}>
            <MentorDirectoryExplorer />
          </MemberSpaceGate>
        </div>
      </Container>
    </section>
  );
}

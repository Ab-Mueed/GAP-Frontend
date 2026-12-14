import type { Metadata } from "next";
import { CommunityGlimpse } from "@/components/community/CommunityGlimpse";
import { CommunityQuestionsWorkspace } from "@/components/community/CommunityQuestionsWorkspace";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { Container } from "@/components/ui/Container";
import { getScreenById } from "@/data/keigap";

const communityScreen = getScreenById("community");

export const metadata: Metadata = {
  title: communityScreen.name,
  description: communityScreen.description,
};

export default function CommunityQuestionsPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            A head start for our permanent members
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {communityScreen.title}
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
            {communityScreen.description}
          </p>
        </div>

        <div className="mt-8">
          <MemberSpaceGate
            spaceName={communityScreen.name}
            preview={<CommunityGlimpse />}
          >
            <CommunityQuestionsWorkspace />
          </MemberSpaceGate>
        </div>
      </Container>
    </section>
  );
}

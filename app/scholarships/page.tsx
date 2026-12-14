import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { ScholarshipsExplorer } from "@/components/scholarships/ScholarshipsExplorer";
import { ScholarshipsGlimpse } from "@/components/scholarships/ScholarshipsGlimpse";
import { Container } from "@/components/ui/Container";
import { getScreenById } from "@/data/keigap";

const scholarshipsScreen = getScreenById("scholarships");

export const metadata: Metadata = {
  title: scholarshipsScreen.name,
  description: scholarshipsScreen.description,
};

export default function ScholarshipsPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            A head start for our permanent members
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {scholarshipsScreen.title}
          </h1>
        </div>

        <div className="mt-8">
          <MemberSpaceGate
            spaceName={scholarshipsScreen.name}
            preview={<ScholarshipsGlimpse />}
          >
            <ScholarshipsExplorer />
          </MemberSpaceGate>
        </div>
      </Container>
    </section>
  );
}

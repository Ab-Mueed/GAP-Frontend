import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { ScholarshipsExplorer } from "@/components/scholarships/ScholarshipsExplorer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const scholarshipsScreen = getScreenById("scholarships");

export const metadata: Metadata = {
  title: scholarshipsScreen.name,
  description: scholarshipsScreen.description,
};

export default function ScholarshipsPage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {scholarshipsScreen.group} · {scholarshipsScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {scholarshipsScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {scholarshipsScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/programs" variant="outline" size="md">
              <span>Explore programmes</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/member-gate" variant="ghost" size="md">
              Membership rules
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={scholarshipsScreen.name}>
          <ScholarshipsExplorer />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

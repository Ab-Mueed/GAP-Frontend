import type { Metadata } from "next";
import Link from "next/link";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { JourneyComparisonTable } from "@/components/resources/JourneyComparisonTable";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const compareScreen = getScreenById("compare");

export const metadata: Metadata = {
  title: compareScreen.name,
  description: compareScreen.description,
};

export default function CompareJourneysPage() {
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
          <span className="text-foreground">{compareScreen.name}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {compareScreen.group} · {compareScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {compareScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {compareScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/alumni" variant="primary" size="md">
              <span>Explore Alumni Library</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/guide" variant="outline" size="md">
              Open checklist
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={compareScreen.name}>
          <JourneyComparisonTable showHeading={false} />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

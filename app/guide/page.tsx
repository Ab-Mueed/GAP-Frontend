import type { Metadata } from "next";
import Link from "next/link";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { PreparationChecklist } from "@/components/resources/PreparationChecklist";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const guideScreen = getScreenById("guide");

export const metadata: Metadata = {
  title: guideScreen.name,
  description: guideScreen.description,
};

export default function GuidePage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-muted"
        >
          <Link href="/resources" className="transition-colors hover:text-brand">
            Resources
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{guideScreen.name}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {guideScreen.group} · {guideScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {guideScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {guideScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/resources" variant="outline" size="md">
              <span>All resources</span>
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/scholarships" variant="ghost" size="md">
              Scholarships
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={guideScreen.name}>
          <div className="space-y-10">
            <PreparationChecklist />

            <Card padding="lg" className="bg-surface-subtle/60">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Connected Member Spaces
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    See how alumni handled these eight steps
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Every journey in the Alumni Library uses these same eight
                    sections so you can compare timelines, budgets, and lessons.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <ButtonLink
                    href="/resources#alumni-library"
                    variant="primary"
                    size="md"
                  >
                    <span>Explore the Alumni Library</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink
                    href="/resources#compare-journeys"
                    variant="outline"
                    size="md"
                  >
                    Compare journeys
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </div>
        </MemberSpaceGate>
      </Section>
    </>
  );
}

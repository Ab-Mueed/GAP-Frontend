import { Suspense } from "react";
import type { Metadata } from "next";
import { ProgramSearchExplorer } from "@/components/programs/ProgramSearchExplorer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { DEGREE_OPTIONS, getScreenById } from "@/data/keigap";
import type { DegreeLevel } from "@/types/keigap";

const programsScreen = getScreenById("programs");

export const metadata: Metadata = {
  title: programsScreen.name,
  description: programsScreen.description,
};

async function ProgramSearchFromParams({
  searchParams,
}: Pick<PageProps<"/programs">, "searchParams">) {
  const resolved = await searchParams;
  const rawQuery = typeof resolved.q === "string" ? resolved.q : "";
  const rawDegree = typeof resolved.degree === "string" ? resolved.degree : "all";
  const rawCountry =
    typeof resolved.country === "string" ? resolved.country : "all";

  const initialDegree: "all" | DegreeLevel = DEGREE_OPTIONS.includes(
    rawDegree as DegreeLevel
  )
    ? (rawDegree as DegreeLevel)
    : "all";

  return (
    <ProgramSearchExplorer
      initialQuery={rawQuery}
      initialDegree={initialDegree}
      initialCountry={rawCountry}
    />
  );
}

export default function ProgramsPage(props: PageProps<"/programs">) {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.08),_transparent_50%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              Discover · {programsScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {programsScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {programsScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WelcomeTriggerButton variant="primary" size="md">
              <span>Start your application</span>
              <ArrowRightIcon className="h-4 w-4" />
            </WelcomeTriggerButton>
            <ButtonLink href="/mentors" variant="outline" size="md">
              Meet mentors
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <Suspense fallback={<ProgramSearchExplorer />}>
          <ProgramSearchFromParams searchParams={props.searchParams} />
        </Suspense>
      </Section>
    </>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { ProgramSearchExplorer } from "@/components/programs/ProgramSearchExplorer";
import { Container } from "@/components/ui/Container";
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
  const rawSubject =
    typeof resolved.subject === "string" ? resolved.subject : "all";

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
      initialSubject={rawSubject}
    />
  );
}

export default function ProgramsPage(props: PageProps<"/programs">) {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Your next chapter
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {programsScreen.title}
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
            Explore overseas bachelor’s and master’s pathways. Confirm
            availability, requirements, and fees on the official university
            website.
          </p>
        </div>

        <div className="mt-8">
          <Suspense fallback={<ProgramSearchExplorer />}>
            <ProgramSearchFromParams searchParams={props.searchParams} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

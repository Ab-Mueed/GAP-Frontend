import type { Metadata } from "next";
import { SavedProgramsView } from "@/components/programs/SavedProgramsView";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ROUTES, getScreenById } from "@/data/keigap";

const savedScreen = getScreenById("saved");

export const metadata: Metadata = {
  title: savedScreen.name,
  description: savedScreen.description,
};

export default function SavedProgramsPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Your shortlist
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              {savedScreen.title}
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
              {savedScreen.description}
            </p>
          </div>

          <ButtonLink href={ROUTES.programs} variant="outline" size="md">
            <span>{savedScreen.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </ButtonLink>
        </div>

        <div className="mt-10">
          <SavedProgramsView />
        </div>
      </Container>
    </section>
  );
}

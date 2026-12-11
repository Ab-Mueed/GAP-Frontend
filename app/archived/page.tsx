import type { Metadata } from "next";
import { ArchivedApplicationView } from "@/components/membership/ArchivedApplicationView";
import { ReapplyButton } from "@/components/membership/ReapplyButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const archivedScreen = getScreenById("archived");

export const metadata: Metadata = {
  title: archivedScreen.name,
  description: archivedScreen.description,
};

export default function ArchivedApplicationPage() {
  return (
    <>
      <Section className="border-b border-border bg-[radial-gradient(circle_at_top_right,_rgba(33,93,73,0.09),_transparent_52%),linear-gradient(to_bottom,_#fafaf8,_#ffffff)] py-12 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {archivedScreen.group} · {archivedScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {archivedScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {archivedScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ReapplyButton />
            <ButtonLink href="/status" variant="outline" size="md">
              Application status
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <ArchivedApplicationView />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { AlumniAttachmentsWorkspace } from "@/components/resources/AlumniAttachmentsWorkspace";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getScreenById } from "@/data/keigap";

const filesScreen = getScreenById("journey-files");

export const metadata: Metadata = {
  title: filesScreen.name,
  description: filesScreen.description,
};

export default function AlumniAttachmentsPage() {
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
          <span className="text-foreground">{filesScreen.name}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              {filesScreen.group} · {filesScreen.name}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {filesScreen.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {filesScreen.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/journey-edit" variant="outline" size="md">
              Contribution editor
            </ButtonLink>
            <ButtonLink href="/my-journeys" variant="ghost" size="md">
              My contributions
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <MemberSpaceGate spaceName={filesScreen.name}>
          <AlumniAttachmentsWorkspace />
        </MemberSpaceGate>
      </Section>
    </>
  );
}

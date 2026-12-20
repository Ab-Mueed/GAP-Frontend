import type { Metadata } from "next";
import Link from "next/link";
import { MentorApplyForm } from "@/components/mentors/MentorApplyForm";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/data/keigap";

export const metadata: Metadata = {
  title: "Become a mentor",
  description:
    "Create a volunteer mentor profile to share your overseas academic experience with applicants from Kashmir.",
};

export default function MentorApplyPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-muted"
        >
          <Link
            href={ROUTES.mentors.public}
            className="transition-colors hover:text-brand"
          >
            Mentors
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Become a mentor</span>
        </nav>

        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Volunteer mentor profile
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            Share your experience forward.
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
            Create your mentor profile. Profiles are reviewed before becoming
            visible to permanent members inside the mentor directory.
          </p>
        </div>

        <div className="mt-8">
          <MentorApplyForm />
        </div>
      </Container>
    </section>
  );
}

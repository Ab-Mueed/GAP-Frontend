import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";

/**
 * Editorial community highlight banner with floating quote card.
 */
export function CommunityShowcaseSection() {
  return (
    <Section className="py-6 sm:py-8">
      <div className="rounded-2xl bg-surface-subtle p-7 sm:p-10 lg:p-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              You don’t have to figure it out alone
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
              Big dreams. Shared journeys.
            </h2>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Ask the questions on your mind. Share what you’ve learned.
              <br className="hidden sm:inline" /> Find your people, wherever
              you’re headed.
            </p>
            <div className="mt-7">
              <ButtonLink href="/community" variant="primary" size="lg">
                <span>Meet the community</span>
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-border/70 bg-surface p-6 shadow-[0_18px_45px_-24px_rgba(23,33,28,0.18)] transition-transform duration-300 sm:p-8 lg:rotate-1 lg:hover:rotate-0">
              <span
                aria-hidden="true"
                className="block font-serif text-4xl leading-none text-brand/35"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 font-serif text-xl leading-snug text-foreground sm:text-2xl">
                Every journey gets a little easier when someone shows you the
                way.
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft font-serif text-xs font-semibold text-brand"
                >
                  k.
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    The idea behind keigap
                  </p>
                  <p className="text-[11px] text-muted">
                    From Kashmir, for your next chapter
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

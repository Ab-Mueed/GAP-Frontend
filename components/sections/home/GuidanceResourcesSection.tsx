import Link from "next/link";
import { ResourceSpotlightCard } from "@/components/cards/ResourceSpotlightCard";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { HOME_RESOURCE_CARDS } from "@/data/keigap";

/**
 * Three-card Member Spaces guidance section ("Good guidance, at every step").
 */
export function GuidanceResourcesSection() {
  return (
    <Section className="pt-8 pb-14 sm:pt-10 sm:pb-20">
      <SectionHeader
        eyebrow="A little clarity goes a long way"
        title="Good guidance, at every step"
        action={
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand whitespace-nowrap"
          >
            <span>All resources</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        {HOME_RESOURCE_CARDS.map((item) => (
          <ResourceSpotlightCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}

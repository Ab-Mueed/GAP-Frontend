import { FeatureCard } from "@/components/cards/FeatureCard";
import {
  BookOpenIcon,
  CheckCircleIcon,
  CompassIcon,
} from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PLATFORM_PILLARS } from "@/data/keigap";

const PILLAR_ICONS = {
  discover: <CompassIcon className="h-5 w-5" />,
  membership: <CheckCircleIcon className="h-5 w-5" />,
  "member-spaces": <BookOpenIcon className="h-5 w-5" />,
} as const;

/**
 * Three-stage overview explaining how students move from initial discovery
 * through membership review into permanent member spaces.
 */
export function PillarsSection() {
  return (
    <Section id="how-it-works" tone="subtle">
      <SectionHeader
        eyebrow="How keigap works"
        title="A clear sequence for your international application"
        description="Browse general pages freely, create a temporary membership when you are ready to apply, and unlock permanent member spaces after approval."
        align="center"
      />

      <div className="grid gap-6 md:grid-cols-3">
        {PLATFORM_PILLARS.map((pillar) => (
          <FeatureCard
            key={pillar.id}
            pillar={pillar}
            icon={
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? (
                <CompassIcon className="h-5 w-5" />
              )
            }
          />
        ))}
      </div>
    </Section>
  );
}

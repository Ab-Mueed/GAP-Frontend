import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ArrowUpRightIcon, GlobeIcon } from "@/components/ui/Icons";
import type { ResourceFeatureCard } from "@/types/keigap";

interface ResourceSpotlightCardProps {
  item: ResourceFeatureCard;
}

function ResourceIllustration({
  variant,
}: {
  variant: ResourceFeatureCard["illustration"];
}) {
  if (variant === "checklist") {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#eef1ea] px-6">
        <div className="flex items-center gap-4">
          <div className="w-24 -rotate-6 rounded-lg border border-border/70 bg-surface p-3 shadow-xs">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="mt-1.5 flex items-center gap-1.5 first:mt-0">
                <span className="h-1.5 w-1.5 rounded-full bg-brand/50" />
                <span className="h-1.5 flex-1 rounded-full bg-[#e6ebe4]" />
              </div>
            ))}
          </div>
          <span className="font-serif text-xl tracking-tight text-muted/80">
            01—08
          </span>
        </div>
      </div>
    );
  }

  if (variant === "globe") {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#eaeff0] px-6">
        <div className="flex items-center gap-2 text-brand/60">
          <GlobeIcon className="h-14 w-14 stroke-[1.2]" />
          <ArrowUpRightIcon className="h-9 w-9 stroke-[1.6] text-brand" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-surface-warm px-6">
      <div className="-rotate-3 text-center">
        <p className="font-serif text-xl leading-tight text-[#7b6e57]">
          Your story
          <br />
          starts here
        </p>
        <div className="mx-auto mt-2.5 h-px w-24 bg-[#c9bfa9]" />
      </div>
    </div>
  );
}

/**
 * Illustrated resource guide spotlight card ("Good guidance, at every step").
 */
export function ResourceSpotlightCard({ item }: ResourceSpotlightCardProps) {
  return (
    <Link
      href={item.href}
      className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Card interactive padding="none" className="h-full overflow-hidden">
        <ResourceIllustration variant={item.illustration} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            {item.eyebrow}
          </p>
          <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand">
            {item.title}
          </h3>
          <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
            {item.description}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3.5 text-xs font-medium text-muted transition-colors group-hover:text-brand">
            <span>{item.ctaLabel}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}

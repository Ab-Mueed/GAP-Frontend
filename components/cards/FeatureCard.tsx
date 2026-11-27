import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import type { PlatformPillar } from "@/types/keigap";

interface FeatureCardProps {
  pillar: PlatformPillar;
  icon: ReactNode;
}

/**
 * Reusable pillar / step card explaining a stage of the keigap workflow.
 */
export function FeatureCard({ pillar, icon }: FeatureCardProps) {
  return (
    <Card interactive padding="lg">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <Badge variant="brand">{pillar.badge}</Badge>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
            {icon}
          </span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          {pillar.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          {pillar.description}
        </p>
      </CardHeader>

      <CardContent>
        <ul className="space-y-2.5">
          {pillar.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-foreground/85"
            >
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        {pillar.ctaAction === "welcome" ? (
          <WelcomeTriggerButton
            variant="ghost"
            size="sm"
            className="px-0 text-brand hover:bg-transparent hover:text-brand-hover"
          >
            <span>{pillar.ctaLabel}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </WelcomeTriggerButton>
        ) : (
          <ButtonLink
            href={pillar.ctaHref}
            variant="ghost"
            size="sm"
            className="px-0 text-brand hover:bg-transparent hover:text-brand-hover"
          >
            <span>{pillar.ctaLabel}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        )}
      </CardFooter>
    </Card>
  );
}

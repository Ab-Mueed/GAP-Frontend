import Link from "next/link";
import { PhotoCreditsLink } from "@/components/layout/PhotoCreditsLink";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/data/keigap";

/**
 * Minimal editorial footer matching the revamped design.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <BrandMark />
            <span>Rooted in Kashmir. Connected to possibility.</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={ROUTES.membership.gate}
              className="transition-colors hover:text-foreground"
            >
              Membership
            </Link>
            <Link
              href={ROUTES.admin.root}
              className="transition-colors hover:text-foreground"
            >
              Admin
            </Link>
            <span>Made for the journey ahead.</span>
            <PhotoCreditsLink />
          </div>
        </div>
      </Container>
    </footer>
  );
}

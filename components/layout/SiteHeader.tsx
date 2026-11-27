import Link from "next/link";
import { MobileNav } from "@/components/layout/MobileNav";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WelcomeTriggerButton } from "@/components/ui/WelcomeTriggerButton";
import { PRIMARY_NAV } from "@/data/keigap";

/**
 * Sticky global navigation bar shared across all pages.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-4 sm:h-18">
          <BrandMark />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <ButtonLink href="#membership-cta" variant="ghost" size="sm">
              Sign in
            </ButtonLink>
            <WelcomeTriggerButton variant="primary" size="sm">
              Start application
            </WelcomeTriggerButton>
          </div>

          <MobileNav items={PRIMARY_NAV} />
        </div>
      </Container>
    </header>
  );
}

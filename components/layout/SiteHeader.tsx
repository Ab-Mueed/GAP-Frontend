import Link from "next/link";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { MobileNav } from "@/components/layout/MobileNav";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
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
            className="hidden items-center gap-0.5 lg:flex"
          >
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <HeaderActions orientation="horizontal" />
          </div>

          <MobileNav items={PRIMARY_NAV} />
        </div>
      </Container>
    </header>
  );
}

import { HeaderActions } from "@/components/layout/HeaderActions";
import { HeaderNavLinks } from "@/components/layout/HeaderNavLinks";
import { MobileNav } from "@/components/layout/MobileNav";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { PRIMARY_NAV } from "@/data/keigap";

/**
 * Sticky global navigation bar shared across all pages.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-4">
          <BrandMark />

          <HeaderNavLinks items={PRIMARY_NAV} />

          <div className="hidden lg:flex">
            <HeaderActions orientation="horizontal" />
          </div>

          <MobileNav items={PRIMARY_NAV} />
        </div>
      </Container>
    </header>
  );
}

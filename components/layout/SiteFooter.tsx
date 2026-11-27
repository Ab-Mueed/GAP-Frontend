import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/keigap";

/**
 * Global site footer with grouped navigation links and platform guidance note.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container>
        <div className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 text-xs text-muted/80">
              All programme, mentor, and alumni examples shown on the homepage
              are illustrative starting points. Always confirm requirements and
              deadlines with official universities and funding providers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {column.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brand}. {SITE_CONFIG.tagline}</p>
          <p>Accent system · #215d49 · Version {SITE_CONFIG.version}</p>
        </div>
      </Container>
    </footer>
  );
}

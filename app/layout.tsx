import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WelcomeDialogProvider } from "@/components/providers/WelcomeDialogProvider";
import { SITE_CONFIG } from "@/data/keigap";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brand} — Your next chapter, beyond borders.`,
    template: `%s · ${SITE_CONFIG.brand}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-brand-soft selection:text-brand">
        <WelcomeDialogProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </WelcomeDialogProvider>
      </body>
    </html>
  );
}

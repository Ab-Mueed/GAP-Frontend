import Image from "next/image";
import Link from "next/link";
import { HeroSearchBar } from "@/components/sections/home/HeroSearchBar";
import { Container } from "@/components/ui/Container";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CompassIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { HERO_DIRECTIONS } from "@/data/keigap";
import type { HeroDirection } from "@/types/keigap";

const SEASON_PANELS = [
  { src: "/images/hero-spring.jpg", alt: "Spring blossoms in Kashmir valley" },
  { src: "/images/hero-summer.jpg", alt: "Summer lake and peaks in Kashmir" },
  { src: "/images/hero-autumn.jpg", alt: "Autumn chinar foliage in Kashmir" },
  { src: "/images/hero-winter.jpg", alt: "Winter snow cottage in Gulmarg" },
] as const;

const DIRECTION_ICONS: Record<HeroDirection["icon"], typeof CompassIcon> = {
  compass: CompassIcon,
  users: UsersIcon,
  book: BookOpenIcon,
};

/**
 * Editorial homepage hero with four-season Kashmir photography backdrop,
 * multi-field programme search bar, and three quick direction links.
 */
export function HomeHero() {
  return (
    <section className="pt-6 pb-4 sm:pt-8 sm:pb-6">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-[#f6f6f2]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-2 sm:grid-cols-4"
          >
            {SEASON_PANELS.map((panel) => (
              <div key={panel.src} className="relative h-full w-full">
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover opacity-55 sm:opacity-65"
                />
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f7f7f4]/95 via-[#f7f7f4]/82 to-[#f7f7f4]/25 sm:via-[#f7f7f4]/78 sm:to-transparent"
          />

          <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-20">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Rooted in Kashmir. Open to the world.</span>
              </p>

              <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                Your next chapter,
                <br />
                beyond <em className="italic text-brand">borders.</em>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/75 sm:text-base">
                Find your degree. Meet people who’ve been there.
                <br className="hidden sm:inline" /> Take your first step towards
                studying abroad
              </p>

              <div className="mt-9 inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e4ebe4] font-serif text-xs font-semibold text-brand"
                >
                  k.
                </span>
                <span className="text-xs font-medium text-foreground/75">
                  A little guidance. A world of possibilities.
                </span>
              </div>
            </div>
          </div>
        </div>

        <HeroSearchBar />

        <div className="mt-8 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {HERO_DIRECTIONS.map((item) => {
            const Icon = DIRECTION_ICONS[item.icon];
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-surface-subtle/40 md:px-6 md:first:pl-2 md:last:pr-2"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

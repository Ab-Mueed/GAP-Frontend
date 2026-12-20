"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";

const SEASON_CREDITS = [
  {
    season: "Spring panel",
    description: "Sunlit blossoms and Kashmir valley meadow at morning mist.",
  },
  {
    season: "Summer panel",
    description: "Dal Lake & Himalayan reflections in clear daylight.",
  },
  {
    season: "Autumn panel",
    description: "Chinar foliage and marigold tones across Kashmir gardens.",
  },
  {
    season: "Winter panel",
    description: "Snow-covered mountain cottage and pines in Gulmarg.",
  },
] as const;

/**
 * Interactive "Photo credits" modal link in the minimal site footer.
 */
export function PhotoCreditsLink() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground cursor-pointer"
      >
        Photo credits
      </button>

      {open ? (
        <Dialog
          open
          onClose={() => setOpen(false)}
          size="sm"
          eyebrow={<Badge variant="brand">Visual attribution</Badge>}
          title="Seasonal Kashmir photography"
          description="Custom editorial seasonal panels representing the four seasons of Kashmir across the homepage hero."
          footer={
            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
            </div>
          }
        >
          <ul className="space-y-2.5 text-sm">
            {SEASON_CREDITS.map((item) => (
              <li
                key={item.season}
                className="rounded-xl border border-border bg-background p-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {item.season}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Dialog>
      ) : null}
    </>
  );
}

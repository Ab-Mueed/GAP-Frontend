import { cn, getInitials } from "@/lib/utils";
import type { MonogramTone, Program } from "@/types/keigap";

const MONOGRAM_STYLES: Record<MonogramTone, string> = {
  rose: "bg-[#f5ebeb] text-[#7b3b3f]",
  slate: "bg-[#edf1f5] text-[#2f4b66]",
  amber: "bg-[#f6f0dc] text-[#6d5924]",
  sage: "bg-[#eaf1ec] text-[#28533f]",
};

interface ProgramMonogramProps {
  program: Pick<Program, "university" | "monogram" | "monogramTone">;
  size?: "md" | "lg";
  className?: string;
}

/**
 * Shared university monogram badge reused across ProgramCard and ProgramOverviewSection.
 */
export function ProgramMonogram({
  program,
  size = "md",
  className,
}: ProgramMonogramProps) {
  const monogramText = program.monogram ?? getInitials(program.university);
  const monogramStyle = MONOGRAM_STYLES[program.monogramTone ?? "sage"];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-serif font-semibold tracking-tight",
        size === "lg" ? "h-12 min-w-12 px-2.5 text-lg" : "h-11 min-w-11 px-2 text-base",
        monogramStyle,
        className
      )}
    >
      {monogramText}
    </span>
  );
}

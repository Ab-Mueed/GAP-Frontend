import { cn } from "@/lib/utils";

interface MentorCapacityMeterProps {
  capacity: number;
  max: number;
  label?: string;
  barWidthClass?: string;
}

/**
 * Shared mentor cohort capacity progress indicator used on cards and profiles.
 */
export function MentorCapacityMeter({
  capacity,
  max,
  label,
  barWidthClass = "w-24",
}: MentorCapacityMeterProps) {
  const isAtCapacity = capacity >= max;
  const percent = max > 0 ? Math.min(100, Math.round((capacity / max) * 100)) : 0;

  return (
    <div className="flex items-center gap-3">
      {label ? <span className="text-xs text-muted">{label}</span> : null}
      <div
        aria-label={`${capacity} of ${max} cohort places filled`}
        className={cn(
          "h-1.5 overflow-hidden rounded-full bg-surface-subtle",
          barWidthClass
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all",
            isAtCapacity ? "bg-muted" : "bg-brand"
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

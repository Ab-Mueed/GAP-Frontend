"use client";

import { CheckCircleIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface ChipSelectProps<T extends string> {
  options: readonly T[];
  value: T | readonly T[];
  onChange: (next: T) => void;
  multiple?: boolean;
  ariaLabel: string;
  className?: string;
}

/**
 * Reusable single- or multi-select pill group for degree levels, countries,
 * and filter tags across forms.
 */
export function ChipSelect<T extends string>({
  options,
  value,
  onChange,
  multiple = false,
  ariaLabel,
  className,
}: ChipSelectProps<T>) {
  const selectedList = Array.isArray(value) ? value : [value];

  return (
    <div
      role={multiple ? "group" : "radiogroup"}
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((option) => {
        const isSelected = selectedList.includes(option);

        return (
          <button
            key={option}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={isSelected}
            onClick={() => onChange(option)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer sm:text-sm",
              isSelected
                ? "border-brand bg-brand-soft text-brand shadow-2xs"
                : "border-border-strong bg-surface text-muted hover:border-brand/50 hover:text-foreground"
            )}
          >
            {isSelected ? (
              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
            ) : null}
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

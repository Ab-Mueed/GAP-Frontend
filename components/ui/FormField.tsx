import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Consistent labeled form field wrapper with optional hint and validation error.
 */
export function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="flex items-center gap-1 text-sm font-medium text-foreground"
      >
        <span>{label}</span>
        {required ? (
          <span aria-hidden="true" className="text-brand">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const CONTROL_BASE_CLASSES =
  "w-full rounded-xl border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-brand/25 disabled:cursor-not-allowed disabled:opacity-60";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className,
  ...props
}: TextInputProps) {
  return (
    <input
      className={cn(
        CONTROL_BASE_CLASSES,
        hasError && "border-red-600 focus:border-red-600 focus:outline-red-600/20",
        className
      )}
      {...props}
    />
  );
}

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  children: ReactNode;
}

export function SelectInput({
  hasError = false,
  className,
  children,
  ...props
}: SelectInputProps) {
  return (
    <select
      className={cn(
        CONTROL_BASE_CLASSES,
        hasError && "border-red-600 focus:border-red-600 focus:outline-red-600/20",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

interface TextareaInputProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextareaInput({
  hasError = false,
  className,
  rows = 4,
  ...props
}: TextareaInputProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        CONTROL_BASE_CLASSES,
        "resize-y",
        hasError && "border-red-600 focus:border-red-600 focus:outline-red-600/20",
        className
      )}
      {...props}
    />
  );
}

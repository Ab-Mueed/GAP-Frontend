"use client";

import type { ReactNode } from "react";
import { useWelcomeDialog } from "@/components/providers/WelcomeDialogProvider";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";

interface WelcomeTriggerButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onBeforeOpen?: () => void;
}

/**
 * Reusable client trigger button that opens the global WelcomeDialog
 * from any Server or Client Component.
 */
export function WelcomeTriggerButton({
  children,
  variant = "primary",
  size = "md",
  className,
  onBeforeOpen,
}: WelcomeTriggerButtonProps) {
  const { openWelcome } = useWelcomeDialog();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        onBeforeOpen?.();
        openWelcome();
      }}
    >
      {children}
    </Button>
  );
}

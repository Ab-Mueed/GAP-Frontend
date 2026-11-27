"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { WelcomeDialog } from "@/components/dialogs/WelcomeDialog";

interface WelcomeDialogContextValue {
  isOpen: boolean;
  openWelcome: () => void;
  closeWelcome: () => void;
}

const WelcomeDialogContext = createContext<WelcomeDialogContextValue | null>(
  null
);

/**
 * Provides global open/close state for the WelcomeDialog without turning
 * server-rendered layouts and pages into Client Components.
 */
export function WelcomeDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openWelcome = useCallback(() => setIsOpen(true), []);
  const closeWelcome = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openWelcome, closeWelcome }),
    [isOpen, openWelcome, closeWelcome]
  );

  return (
    <WelcomeDialogContext.Provider value={value}>
      {children}
      {isOpen ? <WelcomeDialog open onClose={closeWelcome} /> : null}
    </WelcomeDialogContext.Provider>
  );
}

export function useWelcomeDialog(): WelcomeDialogContextValue {
  const context = useContext(WelcomeDialogContext);
  if (!context) {
    throw new Error(
      "useWelcomeDialog must be used inside WelcomeDialogProvider."
    );
  }
  return context;
}

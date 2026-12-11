"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { WelcomeDialog } from "@/components/dialogs/WelcomeDialog";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Route-backed welcome modal wrapper used on /welcome so direct links
 * open the WelcomeDialog cleanly after hydration and navigate back on dismiss.
 */
export function WelcomeRouteModal() {
  const router = useRouter();
  const isHydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!isHydrated) return null;

  return (
    <WelcomeDialog
      open
      onClose={() => router.push("/")}
      closeOnNavigate={false}
    />
  );
}

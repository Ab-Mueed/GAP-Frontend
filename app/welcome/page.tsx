import type { Metadata } from "next";
import HomePage from "@/app/page";
import { WelcomeRouteModal } from "@/components/dialogs/WelcomeRouteModal";
import { getScreenById } from "@/data/keigap";

const welcomeScreen = getScreenById("welcome");

export const metadata: Metadata = {
  title: welcomeScreen.name,
  description: welcomeScreen.description,
};

export default function WelcomePage() {
  return (
    <>
      <HomePage />
      <WelcomeRouteModal />
    </>
  );
}

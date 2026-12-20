import { CommunityShowcaseSection } from "@/components/sections/home/CommunityShowcaseSection";
import { GuidanceResourcesSection } from "@/components/sections/home/GuidanceResourcesSection";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { ProgramsShowcaseSection } from "@/components/sections/home/ProgramsShowcaseSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProgramsShowcaseSection />
      <CommunityShowcaseSection />
      <GuidanceResourcesSection />
    </>
  );
}

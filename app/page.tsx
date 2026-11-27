import { HomeHero } from "@/components/sections/home/HomeHero";
import { MemberSpacesSection } from "@/components/sections/home/MemberSpacesSection";
import { MembershipCtaSection } from "@/components/sections/home/MembershipCtaSection";
import { MentorsShowcaseSection } from "@/components/sections/home/MentorsShowcaseSection";
import { PillarsSection } from "@/components/sections/home/PillarsSection";
import { ProgramsShowcaseSection } from "@/components/sections/home/ProgramsShowcaseSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PillarsSection />
      <ProgramsShowcaseSection />
      <MentorsShowcaseSection />
      <MemberSpacesSection />
      <MembershipCtaSection />
    </>
  );
}

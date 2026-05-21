import { Header, Footer } from "../../layouts";
import { HeroSectionAbout } from "./sections/HeroSectionAbout";
import { AboutSection } from "./sections/AboutSection";
import { MissionVision } from "./sections/MissionVision";
import { CoreValues } from "./sections/CoreValues";
import { TeachersSection } from "./sections/TeachersSection";
import { FounderStory } from "./sections/FounderStory";

export const AboutUsPage = (): JSX.Element => {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-tealed">
      <Header />
       <HeroSectionAbout />
       <AboutSection />
       <MissionVision />
       <CoreValues />
       <TeachersSection />
       <FounderStory />
      <Footer />
    </main>
  );
};
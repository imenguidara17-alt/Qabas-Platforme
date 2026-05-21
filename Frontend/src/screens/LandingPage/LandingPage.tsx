import { HeroSection } from "./sections/HeroSection";
import { KeyStatsSection } from "./sections/KeyStatsSection";
import { LearningJourneySection } from "./sections/LearningJourneySection";
import { NewsletterSection } from "../../layouts/NewsletterSection";
import { OurStorySection } from "./sections/OurStorySection";
import { ProductFeaturesSection } from "./sections/ProductFeaturesSection";
import { ProgramsSection } from "./sections/ProgramsSection/ProgramsSection";
import { Header, Footer } from "../../layouts";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const LandingPage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <HeroSection />
      <OurStorySection />
      <KeyStatsSection />
      <LearningJourneySection />
      <ProductFeaturesSection />
      <ProgramsSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
};

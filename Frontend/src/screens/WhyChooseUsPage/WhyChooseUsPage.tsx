import { Header, Footer } from "../../layouts";
import { LearningPathSection } from "./sections/LearningPathSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { KidTestimonialsSection } from "./sections/KidTestimonialsSection";
export const WhyChooseUsPage = (): JSX.Element => {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-tealed">
      <Header />
      <LearningPathSection />
      <FeaturesSection />
      <KidTestimonialsSection/>
      <Footer />
    </main>
  );
};
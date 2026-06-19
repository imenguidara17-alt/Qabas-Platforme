import { useNavigate } from "react-router-dom";
import { Header, Footer } from "../../layouts";
import { PageHero } from "../../components/PageHero";
import { LearningPathSection } from "./sections/LearningPathSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { KidTestimonialsSection } from "./sections/KidTestimonialsSection";

export const WhyChooseUsPage = (): JSX.Element => {
  const navigate = useNavigate();
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-tealed">
      <Header />
      <PageHero
        title="Why Choose Us"
        subtitle="Ignite their love for the
Arabic & Quran"
        buttonText="Explore Programs"
        onButtonClick={() => navigate("/programs")}
      />
      <LearningPathSection />
      <FeaturesSection />
      <KidTestimonialsSection />
      <Footer />
    </main>
  );
};

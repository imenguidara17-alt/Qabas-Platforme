import { useNavigate } from "react-router-dom";
import { Header, Footer } from "../../layouts";
import { PageHero } from "../../components/PageHero";
import { OurProgramsSection } from "./sections/OurPrograms/";
import { FutureProgramsSection } from "./sections/FuturePrograms/FutureProgramsSection";

export const ProgramsPage = (): JSX.Element => {
  const navigate = useNavigate();
  return (
    <main className="flex w-full flex-col overflow-x-hidden">
      <Header />
      <PageHero
        title="Our Programs"
        subtitle="Find the Perfect Program for Your Child's Arabic & Quran Journey"
        buttonText="View All Programs"
        onButtonClick={() => document.getElementById("programs-list")?.scrollIntoView({ behavior: "smooth" })}
      />
      <div id="programs-list">
        <OurProgramsSection />
      </div>
      <FutureProgramsSection />
      <Footer />
    </main>
  );
};

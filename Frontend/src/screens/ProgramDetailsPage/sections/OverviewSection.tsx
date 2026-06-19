"use client";

import { useState } from "react";
import CurriculumSection from "./CurriculumSection";
import SessionsSection from "./SessionsSection";
import TeacherSection from "./TeacherSection";
import ProgramReviewSection from "./ProgramReviewSection";

interface ProgramProps {
  id: number;
  title: string;
  age: string;
  price: number;
  rating: string;
  image: string;
  description: string;
  lessons: number;
  weeks: number;
  features: string[];
  slug: string;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Curriculum" },
  { id: "sessions", label: "Sessions" },
  { id: "teacher", label: "Teacher" },
  { id: "reviews", label: "Reviews" },
];

type ComponentProps = {
  program: ProgramProps;
  components?: {
    Curriculum?: React.ComponentType<any>;
    Sessions?: React.ComponentType<any>;
    Teacher?: React.ComponentType<any>;
    Reviews?: React.ComponentType<any>;
  };
};

// --- COMPOSANT REUTILISABLE EN-TÊTE ETINCELLE (SPARK DESIGN SYSTEM) ---
const SectionHeader = ({ title }: { title: string }) => (
  <div className="relative mb-6 pt-6 inline-block">
    <div className="absolute top-3 left-[-10px] flex h-5 w-6 pointer-events-none select-none">
      <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
      <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
      <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
    </div>
    <h2 className="font-['Nunito'] text-[22px] font-[700] text-[#f26649] tracking-[0.15em] leading-none">
      {title}
    </h2>
  </div>
);

const OverviewSection = ({ program, components }: ComponentProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState("overview");

  const Curriculum = components?.Curriculum ?? CurriculumSection;
  const Sessions = components?.Sessions ?? SessionsSection;
  const Teacher = components?.Teacher ?? TeacherSection;
  const Reviews = components?.Reviews ?? ProgramReviewSection;

  const handleTab = (id: string) => {
    setActiveTab(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="rounded-[32px] border border-[#E6F2F4] bg-white p-6 shadow-[0_24px_80px_rgba(6,85,103,0.06)] sm:p-10">
          
          {/* Navigation par onglets fixe (sans effet hover sur les éléments inactifs) */}
          <nav className="flex flex-wrap gap-2 border-b border-slate-100 pb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTab(tab.id)}
                className={`rounded-full px-6 py-2.5 font-['Nunito'] text-[15px] font-bold border-0 outline-none transition-colors ${
                  activeTab === tab.id
                    ? "bg-[#E5F3F5] text-[#065567]"
                    : "bg-transparent text-[#4A7D88]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="mt-12 space-y-20">
            {/* Section : Overview */}
            <section id="overview" className="scroll-mt-24">
              <SectionHeader title="Overview" />
              <div className="space-y-4 max-w-4xl font-['Noto_Sans_Arabic'] text-[18px] font-normal leading-[1.75] text-tealed">
                <p>
                  Baraem Qabas is your child's first gentle step into Arabic, designed to make the language feel like home, not homework. We know how hard it is for expatriate families to keep Arabic alive. This program meets your child exactly where they are, using play, music, and stories to build a connection that lasts a lifetime.
                </p>
                <p>
                  Want to learn more about the structure? Read the{" "}
                  <button 
                    onClick={() => handleTab("curriculum")} 
                    className="font-bold text-[#10878B] underline decoration-[#10878B]/30 bg-transparent border-0 p-0 inline-baseline"
                  >
                    Curriculum
                  </button>{" "}
                  section, or jump straight to{" "}
                  <button 
                    onClick={() => handleTab("sessions")} 
                    className="font-bold text-[#10878B] underline decoration-[#10878B]/30 bg-transparent border-0 p-0 inline-baseline"
                  >
                    Sessions
                  </button>{" "}
                  for the weekly plan.
                </p>
              </div>
            </section>
            {/* Sections injectées ou par défaut */}
            <Curriculum program={program} handleTab={handleTab} />
            <Sessions program={program} handleTab={handleTab} />
            <Teacher program={program} handleTab={handleTab} />
            <Reviews program={program} handleTab={handleTab} />
          </div>
        </div>
      </div>
    </section>
  );
};
export default OverviewSection;
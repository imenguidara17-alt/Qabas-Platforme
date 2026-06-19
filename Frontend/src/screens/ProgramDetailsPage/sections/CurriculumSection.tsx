"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, X, Calendar } from "lucide-react";
interface Props {
  program?: any;
  handleTab?: (id: string) => void;
}
interface ModuleData {
  id: number;
  moduleNum: string;
  title: string;
  lessons: string;
  weeks: string;
  description: string;
  skills: string[];
  themeColor: string;     // Couleur principale pour l'icône/bouton
  bgColor: string;        // Fond du badge de la modale
  textColor: string;      // Texte du badge de la modale
}
// Données exhaustives extraites de tes captures d'écran
const modulesData: ModuleData[] = [
  {
    id: 1,
    moduleNum: "MODULE 1",
    title: "Arabic Alphabet Foundations",
    lessons: "5 Lessons",
    weeks: "10 Weeks",
    description: "Learn all 28 letters through vibrant illustrations, memory songs, and guided tracing — one beautiful letter at a time.",
    skills: ["Live Video Session", "Certified Teacher", "Flexible Timetable"],
    themeColor: "#4EBA97", // Vert émeraude clair
    bgColor: "#E5F6F1",
    textColor: "#1A7F60",
  },
  {
    id: 2,
    moduleNum: "MODULE 2",
    title: "My First Arabic Words",
    lessons: "5 Lessons",
    weeks: "10 Weeks",
    description: "Build a vocabulary of 60+ everyday words — colours, animals, family, food — that your child can use straight away.",
    skills: ["Core vocabulary", "Word matching", "Picture association"],
    themeColor: "#F26649", // Orange corail d'origine
    bgColor: "#FDF0ED",
    textColor: "#BA391D",
  },
  {
    id: 3,
    moduleNum: "MODULE 3",
    title: "Sounds & Phonics",
    lessons: "5 Lessons",
    weeks: "10 Weeks",
    description: "Recognise and produce Arabic sounds with confidence through guided audio exercises and playful listen.",
    skills: ["Phonemic awareness", "Listening skills", "Speaking practice"],
    themeColor: "#10878B", // Bleu canard/Sarcelle
    bgColor: "#E7F5F6",
    textColor: "#0A5E61",
  },
  {
    id: 4,
    moduleNum: "MODULE 4",
    title: "Islamic Stories",
    lessons: "5 Lessons",
    weeks: "10 Weeks",
    description: "Discover simple Quranic stories that build values, cultural identity, and a deep love for the Arabic language.",
    skills: ["Quranic vocabulary", "Values & identity", "Comprehension"],
    themeColor: "#E9C46A", // Jaune moutarde doux
    bgColor: "#FDF8EC",
    textColor: "#9A761B",
  },
];

export const CurriculumSection = (_props: Props): JSX.Element => {
  const [selectedModule, setSelectedModule] = useState<ModuleData | null>(null);

  return (
    <section id="curriculum" className="scroll-mt-24">
      
      {/* --- EN-TÊTE ÉTINCELLE (SPARK DESIGN SYSTEM) --- */}
      <div className="relative mb-6 pt-6 inline-block">
        <div className="absolute top-3 left-[-10px] flex h-5 w-6 pointer-events-none select-none">
          <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
        </div>
        <h2 className="font-['Nunito'] text-[22px] font-[700] text-[#f26649] tracking-[0.15em] leading-none ">
          Curriculum
        </h2>
      </div>

      <p className="max-w-4xl font-['Noto_Sans_Arabic'] text-[18px] font-normal leading-[1.75] text-tealed">
        The curriculum is built around four core modules that help children explore Arabic through listening, speaking, reading, and play. Each module is short, fun, and structured to keep your child engaged while they build confidence.
      </p>

      {/* --- GRILLE DES MODULES (CARTES DESIGN) --- */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {modulesData.map((mod) => (
          <motion.div
            key={mod.id}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => setSelectedModule(mod)}
            className="group cursor-pointer rounded-[24px] border border-[#E6F2F4] bg-white p-6 shadow-[0_4px_20px_rgba(6,85,103,0.02)] hover:shadow-[0_12px_32px_rgba(6,85,103,0.06)] transition-all duration-300 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              {/* Cercle Icône coloré selon le module */}
              <div 
                className="flex h-12 w-12 items-center justify-center rounded-full text-white mb-5 transition-transform group-hover:scale-105"
                style={{ backgroundColor: mod.themeColor }}
              >
                <BookOpen size={20} className="stroke-[2.5]" />
              </div>

              {/* Tag Module */}
              <span 
                className="font-['Nunito'] text-[13px] font-[800] tracking-wider uppercase block mb-2"
                style={{ color: mod.themeColor }}
              >
                {mod.moduleNum}
              </span>

              {/* Titre du Module */}
              <h3 className="font-['Nunito'] text-[17px] font-[800] text-[#065567] leading-[1.35]">
                {mod.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- MODALE DE DÉTAILS ANIMÉE (POPUP EFFECT) --- */}
      <AnimatePresence>
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            
            {/* Arrière-plan flouté / d'assombrissement */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="absolute inset-0 bg-[#065567]/30 backdrop-blur-sm"
            />

            {/* Fenêtre Modale principale */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 25, stiffness: 350 } }}
              exit={{ opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } }}
              className="relative w-full max-w-3xl rounded-[32px] border border-[#E6F2F4] bg-white p-6 shadow-[0_32px_96px_rgba(6,85,103,0.16)] sm:p-10 z-10 overflow-hidden"
            >
              {/* Bouton de fermeture absolu */}
              <button
                onClick={() => setSelectedModule(null)}
                className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F4F7] text-[#4A7D88] hover:bg-[#E5E9F0] hover:text-[#065567] transition-colors border-0"
              >
                <X size={18} />
              </button>

              {/* Structure interne identique à tes captures d'écran */}
              <div className="flex flex-col space-y-6">
                
                {/* Icône principale en haut à gauche */}
                <div 
                  className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-sm"
                  style={{ backgroundColor: selectedModule.themeColor }}
                >
                  <BookOpen size={24} className="stroke-[2.5]" />
                </div>

                {/* Range de métadonnées (Module, Leçons, Semaines) */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                  <span 
                    className="font-['Nunito'] text-[15px] font-[900] tracking-wider uppercase"
                    style={{ color: selectedModule.themeColor }}
                  >
                    {selectedModule.moduleNum}
                  </span>
                  
                  {/* Indicateur de leçons */}
                  <div className="flex items-center gap-2 text-[#4A7D88]">
                    <BookOpen size={16} className="text-[#4A7D88]/70" />
                    <span className="font-['Nunito'] text-[15px] font-bold">{selectedModule.lessons}</span>
                  </div>

                  {/* Indicateur de semaines */}
                  <div className="flex items-center gap-2 text-[#4A7D88]">
                    <Calendar size={16} className="text-[#4A7D88]/70" />
                    <span className="font-['Nunito'] text-[15px] font-bold">{selectedModule.weeks}</span>
                  </div>
                </div>

                {/* Titre principal */}
                <h3 className="font-['Nunito'] text-[28px] font-[900] text-[#065567] leading-tight">
                  {selectedModule.title}
                </h3>

                {/* Description de la fiche */}
                <p className="font-['Noto_Sans_Arabic'] text-[16px] font-normal leading-[1.7] text-[#4A7D88]">
                  {selectedModule.description}
                </p>

                {/* Section : Skills Covered */}
                <div className="pt-2">
                  <h4 className="font-['Nunito'] text-[14px] font-[800] text-[#065567] uppercase tracking-wider mb-3">
                    Skills Covered
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedModule.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-full px-4 py-2 font-['Noto_Sans_Arabic'] text-[14px] font-medium border-0 transition-colors"
                        style={{ 
                          backgroundColor: selectedModule.bgColor, 
                          color: selectedModule.textColor 
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </section>
  );
};

export default CurriculumSection;
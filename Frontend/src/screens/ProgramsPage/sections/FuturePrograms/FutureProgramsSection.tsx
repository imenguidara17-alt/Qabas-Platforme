"use client";
import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";

interface FutureProgramProps {
  title: string;
  season: string;
  description: string;
  tags: string[];
}

// Deux programmes uniques avec des noms entièrement renouvelés
const futurePrograms: FutureProgramProps[] = [
  {
    title: "Rayan Arabic Club",
    season: "Summer 2026",
    description: "The perfect first step—a playful introduction to Arabic letters, sounds, and foundational Islamic values through engaging stories, interactive songs, and educational games.",
    tags: ["Ages 3-5", "Live Video Sessions", "Certified Native Teachers", "Flexible Schedule"],
  },
  {
    title: "Al-Furqan Academy",
    season: "Autumn 2026",
    description: "Designed for young explorers ready to master reading and writing. Focuses on full sentence construction, early grammar components, and expanding daily conversational vocabulary.",
    tags: ["Ages 6-9", "Interactive Homework", "Small Group Learning", "Progress Tracking"],
  }
];

export const FutureProgramsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#F0F9FA] py-24 px-6 lg:px-[75px] overflow-hidden">
      <div className="mx-auto max-w-[1440px]">
        
        {/* --- HEADER --- */}
        <div className="mb-16">
          <div className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              Coming Soon
            </span>
          </div>
          <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)]">
            A Clear Path For Every Stage of Learning          
          </h2>
        </div>

        {/* --- GRID DES CARTES --- */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {futurePrograms.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row bg-white rounded-[32px] p-6 md:p-8 shadow-[0_10px_40px_rgba(6,85,103,0.04)] border border-[#E5F3F5] transition-all hover:shadow-[0_20px_50px_rgba(6,85,103,0.08)]"
            >
              {/* Image / Placeholder à gauche */}
              <div className="w-full md:w-[200px] lg:w-[240px] h-[200px] md:h-auto bg-[#F4F4F4] rounded-[24px] flex items-center justify-center mb-6 md:mb-0 md:mr-8 shrink-0">
                <div className="flex flex-col items-center gap-2 opacity-20">
                  <ImageIcon size={48} className="text-[#065567]" />
                </div>
              </div>

              {/* Contenu à droite */}
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4 gap-4">
                  <h3 className="font-['Nunito'] text-[24px] font-[900] text-[#065567]">
                    {program.title}
                  </h3>
                  <Badge 
                    variant="secondary" 
                    className="bg-[#E5F3F5] text-[#065567] border-0 font-['Nunito'] font-bold text-[11px] px-3 py-1 rounded-full whitespace-nowrap shrink-0"
                  >
                    {program.season}
                  </Badge>
                </div>

                <p className="font-['Noto_Sans_Arabic'] text-[16px] leading-[1.7] text-[#4A7D88] mb-8">
                  {program.description}
                </p>

                {/* Footer Badges / Tags */}
                <div className="mt-auto flex flex-wrap gap-2">
                  {program.tags.map((tag, tIdx) => (
                    <Badge
                      key={tIdx}
                      variant="outline"
                      className="border-[#CFE7E8] bg-transparent text-[#4A7D88] font-['Nunito'] font-bold text-[10px] md:text-[11px] px-3 py-1 rounded-full hover:bg-[#CFE7E8] hover:text-[#065567] transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureProgramsSection;
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface PathStepProps {
  badgeText: string;
  title: string;
  description: string;
  isFirst?: boolean;
  isLast?: boolean;
  index: number;
}

const PathStep: React.FC<PathStepProps> = ({ badgeText, title, description, isFirst, isLast, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
    className={`relative flex gap-6 sm:gap-8 ${!isFirst ? 'mt-10 sm:mt-14' : ''}`} // Augmentation de l'espace entre les étapes
  >
    {/* Timeline Vertical Line & Dot */}
    <div className="flex flex-col items-center shrink-0">
      <div className="w-4 h-4 mt-1.5 bg-white border-2 border-[#065567] rounded-full z-10 shadow-[0_0_0_4px_rgba(207,231,232,0.5)]" />
      {!isLast && (
        <div className="absolute top-6 left-2 h-[calc(100%+24px)] -ml-px w-px border-l-2 border-dashed border-[#CFE7E8] -z-0" />
      )}
    </div>

    {/* Content Card */}
    <div className="space-y-3 pb-2"> {/* Plus d'espace sous le badge et le titre */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CFE7E8] text-[#065567] font-black">
        <Sparkles size={11} className="fill-current text-[#065567]" />
        <span className="text-[9px] sm:text-[11px] uppercase tracking-wider">{badgeText}</span>
      </div>
      
      <h4 className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#065567] leading-tight max-[640px]:text-[18px]">
        {title}
      </h4>
      
      <p className="max-w-[480px] font-body-body text-[length:var(--body-body-font-18)] font-[number:var(--body-body-font-weight)] text-[#4A7D88] leading-relaxed max-[640px]:text-[14px]">
        {description}
      </p>
    </div>
  </motion.div>
);

export const LearningPathSection = (): JSX.Element => {
  const steps = [
    {
      badge: "For Kids Aged 3-5",
      title: "Discover & Play",
      description: "Focus on Arabic letters and short Quranic verses through colorful stories, catchy songs, and sensory play."
    },
    {
      badge: "For Kids Aged 6-8",
      title: "Build & Understand",
      description: "Introduction to basic Tajweed and vocabulary building using gamified quests and interactive puzzles."
    },
    {
      badge: "For Kids Aged 9-12",
      title: "Master & Reflect",
      description: "Fluent reading and deep comprehension through personalized journeys and real-world connections."
    }
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-6 sm:px-12 lg:px-24 bg-white overflow-hidden w-full">
      {/* gap-16 lg:gap-24 : Augmentation de l'espace horizontal entre les deux grandes colonnes */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Header & Image */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-14" // Augmentation de l'espace entre le texte du haut et l'image
        >
          <div className="space-y-5 sm:space-y-6"> {/* Plus d'espace entre les titres et le paragraphe */}
            <div className="relative inline-block pt-4"> 
              {/* Sparks Perfectly Rounded */}
              <div className="absolute top-[0px] left-[-10px] flex h-[18px] w-5 pointer-events-none select-none">
                <span className="absolute left-[0px] top-[8px] h-[11px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[4px] top-[3px] h-[11px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[10px] top-[0px] h-[11px] w-[2.5px] rotate-[5deg] rounded-full bg-[#f26649]" />
              </div>
              
              <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]  max-[640px]:text-[13px]">
                Learning Path
              </p>
            </div>

            <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[1.2] max-[1024px]:text-[32px] max-[640px]:text-[24px]">
              A Clear Path For Every <br className="hidden sm:inline" />Stage of Learning
            </h2>
            
            <p className="font-body-body text-lg text-[#4A7D88] max-w-[520px] leading-relaxed max-[1024px]:text-[16px] max-[640px]:text-[14px]">
              We guide your child through a structured and age-based journey that builds skills step by step making learning simple, engaging, and meaningful.
            </p>
          </div>

          {/* Styled Image Container */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative w-full max-w-[460px]"
          >
            <div className="aspect-[4/3] rounded-t-full rounded-bl-full overflow-hidden border-4 sm:border-8 border-white shadow-[0_12px_40px_rgba(6,85,103,0.08)] bg-slate-50">
              <img 
                src="/assets/learning-child.png" 
                alt="Enfant apprenant"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#FCF3DE]/50 rounded-full -z-10 blur-3xl pointer-events-none" />
          </motion.div>
        </motion.div>

        {/* Right Side: Timeline Steps */}
        <div className="lg:pl-6 mt-8 lg:mt-0">
          {steps.map((step, index) => (
            <PathStep
              key={index}
              index={index}
              badgeText={step.badge}
              title={step.title}
              description={step.description}
              isFirst={index === 0}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default LearningPathSection;
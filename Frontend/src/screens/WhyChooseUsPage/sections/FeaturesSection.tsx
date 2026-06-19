"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Layout, Target, Zap, Heart, Trophy } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

// Variants pour l'effet de cascade (stagger) des cartes
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <motion.div 
    variants={cardVariants}
    whileHover={{ 
      scale: 1.03, 
      y: -6,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }}
    className="p-4 sm:p-6 md:p-8 rounded-[20px] sm:rounded-[32px] bg-white flex flex-col gap-2.5 sm:gap-5 h-full shadow-[0_8px_30px_rgb(6,85,103,0.02)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(6,85,103,0.08)]"
  >
    {/* Conteneur de l'icône avec un micro-effet de rotation au survol de la carte */}
    <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-full bg-[#EFC358] flex items-center justify-center text-white shrink-0">
      {React.cloneElement(icon as React.ReactElement, { className: "w-4 h-4 sm:w-6 sm:h-6" })}
    </div>

    {/* Titre : Design System & compact sur mobile (2 colonnes) */}
    <h3 className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#065567] leading-snug max-[1024px]:text-[18px] max-[640px]:text-[14px]">
      {title}
    </h3>

    {/* Description : Design System & lisible sur petit écran */}
    <p className="font-body-body text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] text-[#4A7D88] leading-relaxed max-[1024px]:text-[14px] max-[640px]:text-[11.5px]">
      {description}
    </p>
  </motion.div>
);

export const FeaturesSection = (): JSX.Element => {
  const features = [
    {
      icon: <Lightbulb />,
      title: "Interactive Quizzes",
      description: "Quick, fun assessments that feel more like games than tests, ensuring kids retain what they learn."
    },
    {
      icon: <Layout />,
      title: "Live Sessions",
      description: "Optional small-group classes with inspiring, verified teachers who bring energy and warmth."
    },
    {
      icon: <Target />,
      title: "Personalized Paths",
      description: "An adaptive curriculum that changes based on your child's pace and learning style."
    },
    {
      icon: <Zap />,
      title: "Gamified Rewards",
      description: "Kids earn stars, unlock digital badges, and progress through levels to stay motivated."
    },
    {
      icon: <Heart />,
      title: "Audio Pronunciation",
      description: "Built-in voice tools that listen to your child and gently correct their Tajweed and Arabic."
    },
    {
      icon: <Trophy />,
      title: "Track Progress",
      description: "Track your child’s development with simple insights and visible learning milestones."
    }
  ];

  // Animation globale pour l'apparition en cascade de la grille
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  return (
    <section className="py-12 sm:py-20 px-3 sm:px-8 lg:px-24 bg-[#F7EFD8] overflow-hidden w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Header animé globalement avec un effet moderne et épuré */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-10 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="relative h-14 w-2 shrink-0">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              Our Features
            </span>
          </div>

          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-2xl font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[1.2] max-[1024px]:text-[32px] max-[640px]:text-[20px]"
          >
            Everything Your Child <br /> Needs to Succeed
          </motion.h2>
        </motion.div>

        {/* Grille de cartes animée avec effet de cascade */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-10"
        >
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              index={index}
              {...feature}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturesSection;
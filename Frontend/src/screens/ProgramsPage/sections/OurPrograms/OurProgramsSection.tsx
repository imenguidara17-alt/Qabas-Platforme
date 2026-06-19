"use client";
import { useState } from 'react';
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, SlidersHorizontal, ArrowRight, Baby, Star } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";

interface ProgramProps {
  id: number;
  title: string;
  age: "Ages 3-5" | "Ages 6 - 9" | "Ages 10 - 12";
  price: number;
  rating: string;
  description: string;
  lessons: number;
  weeks: number;
  features: string[];
}

const programsData: ProgramProps[] = [
  // --- AGES 3-5: BARAEM QABAS ---
  {
    id: 1,
    title: "Baraem Qabas ",
    age: "Ages 3-5",
    price: 23,
    rating: "4.8/5",
    description: "A playful introduction to Arabic through interactive stories, sounds, and vibrant colors designed for early childhood.",
    lessons: 5,
    weeks: 10,
    features: [
      "Learn through songs & rhymes",
      "First alphabet letters step-by-step",
      "Short 10-min animated lessons"
    ]
  },
  {
    id: 2,
    title: "Rowad Qabas",
    age: "Ages 3-5",
    price: 27,
    rating: "4.7/5",
    description: "Building early vocabulary around nature, animals, and daily routine conversations using highly visual modules.",
    lessons: 6,
    weeks: 10,
    features: [
      "Interactive voice-matching games",
      "Basic manners & polite Arabic words",
      "Engaging tracing and coloring activities"
    ]
  },

  // --- AGES 6-9: HUFAZZ QABAS ---
  {
    id: 3,
    title: "Hufazz Qabas Juz' Amma",
    age: "Ages 6 - 9",
    price: 35,
    rating: "4.9/5",
    description: "A beautiful journey into Quran memorization and Tajweed rules using gentle, rewarding, and modern techniques.",
    lessons: 12,
    weeks: 12,
    features: [
      "Correct pronunciation & Tajweed foundations",
      "Interactive Quran tracking dashboard",
      "Short Surahs memorization & meanings"
    ]
  },
  {
    id: 4,
    title: "Hufazz Qabas Tajweed Stories",
    age: "Ages 6 - 9",
    price: 38,
    rating: "4.8/5",
    description: "Understanding the beautiful stories behind the verses while mastering advanced recitation and rhythmic rules.",
    lessons: 10,
    weeks: 12,
    features: [
      "Visual rules for Noon and Meem Sakinah",
      "Prophetic stories tailored for kids",
      "Weekly live group recitation circles"
    ]
  },

  // --- AGES 10-12: ROWAD QABAS ---
  {
    id: 5,
    title: "Nour Qabas ",
    age: "Ages 10 - 12",
    price: 45,
    rating: "4.9/5",
    description: "Master full Arabic conversations, build structured arguments, and express thoughts fluently both in speech and writing.",
    lessons: 18,
    weeks: 12,
    features: [
      "Real-world situational dialogues",
      "Basic grammar made easy & visual",
      "Presentation and public speaking skills"
    ]
  },
  {
    id: 6,
    title: "Rowad Qabas Literature & Leadership",
    age: "Ages 10 - 12",
    price: 49,
    rating: "4.9/5",
    description: "Explore classic inspiring Arabic literature, poetry basics, and advanced creative writing structures for young leaders.",
    lessons: 15,
    weeks: 10,
    features: [
      "Short story essay workshops",
      "Introduction to syntax and eloquence",
      "Personalized tutor feedback loops"
    ]
  }
];

const filterOptions = ["All", "Ages 3-5", "Ages 6 - 9", "Ages 10 - 12"] as const;

const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
};

export const OurProgramsSection = (): JSX.Element => {
  const [activeFilter, setActiveFilter] = useState<typeof filterOptions[number]>("All");

  const filteredPrograms = activeFilter === "All" 
    ? programsData 
    : programsData.filter((program) => program.age === activeFilter);

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">
        
        {/* Header */}
        <div className="mb-12 text-left">
          <div className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              Our Programs
            </span>
          </div>
          <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)] mb-14">
            Choose the right program 
          </h2>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 font-['Nunito'] font-[900] text-[#065567] text-[16px]">
              <SlidersHorizontal size={18} className="text-[#065567]" />
              <span>Filters :</span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`
                      px-6 py-2.5 font-['Nunito'] font-bold text-[14px] transition-all duration-300 border-2 outline-none
                      rounded-full
                      ${
                        isActive
                          ? "bg-[#10878B] border-[#10878B] text-white shadow-lg scale-105" 
                          : "bg-transparent border-[#065567]/20 text-[#065567] hover:bg-[#CFE7E8] hover:border-[#CFE7E8] focus:ring-4 focus:ring-[#CFE7E8]/50"
                      }
                    `}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] pt-4 pb-8 min-h-[620px]">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex justify-center"
              >
                <Link
                  to={`/programs/${program.id}`}
                  className="group relative flex flex-col min-h-[580px] sm:min-h-[610px] max-w-[400px] w-full overflow-hidden rounded-[20px] bg-transparent shadow-[0_20px_50px_rgba(6,85,103,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(6,85,103,0.1)]"
                >
                  <img
                    className="absolute left-0 top-0 h-full w-full object-fill pointer-events-none"
                    alt="Vector background"
                    src="/images/Vector 8.svg"
                  />

                  {/* Image container */}
                  <div className="relative h-[233px] w-full overflow-hidden rounded-[20px] bg-[#CFE7E8]/30 shrink-0">
                    <img
                      src="/images/Vector 9.png"
                      alt="Program visual"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                    <Badge className="absolute top-4 left-4 z-20 inline-flex h-7 rounded-full bg-[#E5F3F5] px-3 py-0 text-[#065567] shadow-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Baby size={14} className="text-[#065567]" />
                        <span className="font-['Nunito'] text-[11px] font-bold leading-[13.2px] tracking-[0]">
                          {program.age}
                        </span>
                      </span>
                    </Badge>

                    <Badge
                      variant="outline"
                      className="absolute top-4 right-4 z-20 bg-white border-0 text-[#065567] font-['Nunito'] font-extrabold text-[12px] px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 hover:bg-white"
                    >
                      <Star size={14} className="fill-[#E9C46A] text-[#E9C46A]" />
                      {program.rating}
                    </Badge>
                  </div>

                  {/* Conteneur principal de contenu */}
                  <div className="relative z-10 flex-1 flex flex-col justify-between p-[30px] pt-6">
                    
                    {/* Zone textuelle supérieure */}
                    <div className="flex flex-col gap-5">
                      
                      <h3 className="font-['Nunito'] text-[24px] font-[900] text-[#065567] leading-tight">
                        {program.title}
                      </h3>

                      <p className="font-['Noto_Sans_Arabic'] text-[14px] font-normal leading-[1.6] text-[#4A7D88]">
                        {truncateText(program.description, 75)}
                      </p>

                      {/* Sous-bloc des leçons et des fonctionnalités */}
                      {/* Augmentation du gap à space-y-4 (16px) pour donner plus d'espace sous la ligne des leçons/semaines */}
                      <div className="space-y-4">
                        
                        {/* Ligne des leçons et semaines */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center gap-2 font-['Nunito'] text-[13px] font-bold text-[#065567]">
                            <BookOpen size={16} className="text-[#6BB4C1]" />
                            <span>{program.lessons} Lessons</span>
                          </div>
                          <div className="flex items-center gap-2 font-['Nunito'] text-[13px] font-bold text-[#065567]">
                            <Clock size={16} className="text-[#6BB4C1]" />
                            <span>{program.weeks} Weeks</span>
                          </div>
                        </div>
                        
                        {/* Liste des avantages (Features/Benefits) */}
                        <ul className="space-y-2.5">
                          {program.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#10878B] text-white mt-0.5 shrink-0">
                                <span className="text-[10px] font-bold">✓</span>
                              </span>
                              <span className="font-['Noto_Sans_Arabic'] text-[13px] font-normal text-[#065567] leading-tight">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Footer de la carte (Prix + Action) */}
                    <div className="flex items-center justify-between pt-5 border-t border-[#065567]/5 mt-4">
                      <div className="flex items-center gap-1 font-['Nunito'] text-[24px] font-[900] text-[#065567]">
                        <span className="text-[18px] font-bold">$</span>
                        {program.price}
                      </div>
                      <span className="inline-flex items-center gap-2 font-['Nunito'] font-[900] text-[15px] text-[#10878B] transition-transform group-hover:translate-x-1">
                        Enroll Now
                        <ArrowRight size={16} />
                      </span>
                    </div>

                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default OurProgramsSection;
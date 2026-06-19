"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TeacherCard, TeacherCardProps } from "../../../components/ui/teacher-card";
import { cn } from '../../../lib/utils';

const teachers: TeacherCardProps[] = [
  {
    name: "Fatima A.",
    role: "Arabic Teacher",
    description: "5+ years of experience helping children learn Arabic through engaging activities and structured lessons.",
    avatar: "/images/fatima-teacher.jpg",
    tags: ["Arabic Learning", "Quran Basics", "Kids Education"],
  },
  {
    name: "Sara K.",
    role: "Quran Educator",
    description: "Specializes in joyful Quran learning that keeps children motivated and connected to their faith.",
    avatar: "/images/sarra-teacher.jpg",
    tags: ["Quran Skills", "Fun Lessons", "Child-Friendly"],
  },
  {
    name: "Lina M.",
    role: "Language Coach",
    description: "Helps young learners build confidence in Arabic with playful, structured and meaningful lessons.",
    avatar: "/images/lina-teacher.jpg",
    tags: ["Language Support", "Interactive", "Safe Space"],
  },
  {
    name: "Ahmed R.",
    role: "Islamic Studies",
    description: "Passionate about teaching Islamic values through storytelling and interactive group discussions.",
    avatar: "/images/ahmed-teacher.jpg",
    tags: ["Values", "Storytelling", "Mentorship"],
  },
  {
    name: "Yasmine H.",
    role: "Arabic Specialist",
    description: "Focuses on phonetics and early literacy for children aged 3 to 6 living abroad.",
    avatar: "/images/yasmine-teacher.jpg",
    tags: ["Early Years", "Phonetics", "Creative"],
  },
  {
    name: "Omar S.",
    role: "Quran & Tajweed",
    description: "Expert in Tajweed rules, making complex pronunciation simple and fun for young minds.",
    avatar: "/images/omar-teacher.jpg",
    tags: ["Tajweed", "Quran", "Expert"],
  },
];

export const TeachersSection = (): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Update visible cards based on viewport width
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640)       setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else                               setCardsPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Reset index when cardsPerView changes so we don't land out-of-bounds
  useEffect(() => {
    setCurrentIndex(0);
  }, [cardsPerView]);

  const maxIndex = Math.max(0, teachers.length - cardsPerView);

  const nextSlide = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));

  // Card width class based on cardsPerView
  const cardWidth =
    cardsPerView === 1 ? "min-w-full" :
    cardsPerView === 2 ? "min-w-[calc(50%-15px)]" :
                         "min-w-[calc(33.333%-20px)]";

  // Translate percentage per step
  const translateX = `calc(-${currentIndex * (100 / cardsPerView)}% - ${currentIndex * (30 / cardsPerView)}px)`;

  const totalDots = maxIndex + 1;

  return (
    <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[75px]">

        {/* Header */}
        <div className="mb-10 sm:mb-12 lg:mb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="relative h-14 w-2 shrink-0">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              Our Teachers
            </span>
          </div>
          <h2 className="font-['Nunito'] text-[22px] sm:text-[30px] lg:text-[48px] font-[900] leading-tight text-[#065567] mb-4 sm:mb-6">
            Meet Our Inspiring Educators
          </h2>
          <p className="mx-auto max-w-[750px] font-['Noto_Sans_Arabic'] text-[14px] sm:text-[16px] lg:text-[18px] leading-[1.8] text-[#4A7D88]">
            Our teachers aren't just experts in their fields; they are passionate mentors trained to connect with children.
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Prev button */}
          <button
            onClick={prevSlide}
            className="absolute left-[-16px] sm:left-[-20px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#10878B] text-[#10878B] flex items-center justify-center bg-white hover:bg-[#10878B] hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next button */}
          <button
            onClick={nextSlide}
            className="absolute right-[-16px] sm:right-[-20px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#10878B] text-white flex items-center justify-center shadow-lg hover:bg-[#0d6e73] transition-all duration-300"
          >
            <ChevronRight size={20} />
          </button>

          {/* Cards wrapper */}
          <div className="overflow-hidden px-2 py-6 sm:py-8">
            <motion.div
              className="flex gap-[30px]"
              animate={{ x: translateX }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {teachers.map((teacher, index) => (
                <motion.div
                  key={index}
                  className={`${cardWidth} flex`}
                >
                  <TeacherCard
                    name={teacher.name}
                    role={teacher.role}
                    description={teacher.description}
                    avatar={teacher.avatar}
                    tags={teacher.tags}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="mt-6 flex justify-center gap-2.5">
          {Array.from({ length: totalDots }).map((_, dot) => (
            <button
              key={dot}
              onClick={() => setCurrentIndex(dot)}
              className={cn(
                "h-3 rounded-full transition-all duration-300",
                currentIndex === dot ? "w-8 bg-[#10878B]" : "w-3 bg-[#E5F3F5]"
              )}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeachersSection;

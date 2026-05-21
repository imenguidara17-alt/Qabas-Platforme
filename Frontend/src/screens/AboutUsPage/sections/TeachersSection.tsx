"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { cn } from '../../../lib/utils';

interface TeacherCardProps {
  name: string;
  role: string;
  description: string;
  avatar: string;
  tags: string[];
}

const teachers: TeacherCardProps[] = [
  {
    name: "Fatima A.",
    role: "Arabic Teacher",
    description: "5+ years of experience helping children learn Arabic through engaging activities and structured lessons.",
    avatar: "/images/teacher-1.png",
    tags: ["Arabic Learning", "Quran Basics", "Kids Education"],
  },
  {
    name: "Sara K.",
    role: "Quran Educator",
    description: "Specializes in joyful Quran learning that keeps children motivated and connected to their faith.",
    avatar: "/images/teacher-2.png",
    tags: ["Quran Skills", "Fun Lessons", "Child-Friendly"],
  },
  {
    name: "Lina M.",
    role: "Language Coach",
    description: "Helps young learners build confidence in Arabic with playful, structured and meaningful lessons.",
    avatar: "/images/teacher-3.png",
    tags: ["Language Support", "Interactive", "Safe Space"],
  },
  {
    name: "Ahmed R.",
    role: "Islamic Studies",
    description: "Passionate about teaching Islamic values through storytelling and interactive group discussions.",
    avatar: "/images/teacher-1.png", 
    tags: ["Values", "Storytelling", "Mentorship"],
  },
  {
    name: "Yasmine H.",
    role: "Arabic Specialist",
    description: "Focuses on phonetics and early literacy for children aged 3 to 6 living abroad.",
    avatar: "/images/teacher-2.png",
    tags: ["Early Years", "Phonetics", "Creative"],
  },
  {
    name: "Omar S.",
    role: "Quran & Tajweed",
    description: "Expert in Tajweed rules, making complex pronunciation simple and fun for young minds.",
    avatar: "/images/teacher-3.png",
    tags: ["Tajweed", "Quran", "Expert"],
  },
];

export const TeachersSection = (): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= teachers.length - 2 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? teachers.length - 3 : prev - 1));
  };

  return (
    <section className="relative bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">
        
        {/* Header */}
        <div className="mb-16 text-center relative">
          <div className="flex items-center justify-center gap-2 mb-4">
             <img src="/images/sun-icon.svg" alt="" className="w-6 h-6" />
             <span className="text-[#FF8566] font-['Nunito'] font-[900] uppercase tracking-[0.2em] text-sm">
               Our Teachers
             </span>
          </div>
          <h2 className="font-['Nunito'] text-[36px] md:text-[48px] font-[900] leading-tight text-[#065567] mb-6">
            Meet Our Inspiring Educators
          </h2>
          <p className="mx-auto max-w-[750px] font-['Noto_Sans_Arabic'] text-[18px] leading-[1.9] text-[#4A7D88]">
            Our teachers aren't just experts in their fields; they are passionate mentors trained to connect with children.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative group">
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border-2 border-[#065567] text-[#065567] flex items-center justify-center bg-white hover:bg-[#065567] hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>

          <button 
            onClick={nextSlide}
            className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#065567] text-white flex items-center justify-center shadow-lg hover:bg-[#04404e] transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          {/* Animated Cards Wrapper */}
          <div className="overflow-hidden px-4 py-8"> {/* Padding ajouté pour ne pas couper l'ombre */}
            <motion.div 
              className="flex gap-[30px]" // Gap de 30px entre les cartes
              animate={{ x: `calc(-${currentIndex * (100 / 3.07)}%)` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {teachers.map((teacher, index) => (
                <motion.div 
                  key={index}
                  className="min-w-full md:min-w-[calc(33.333%-20px)] flex"
                >
                  <Card className="flex-1 overflow-hidden rounded-[32px] border-0 shadow-[0_15px_45px_rgba(6,85,103,0.08)] bg-white transition-shadow hover:shadow-[0_20px_50px_rgba(6,85,103,0.12)]">
                    <CardContent className="flex h-full flex-col items-center gap-6 p-8 text-center">
                      
                      {/* Photo - Suppression du bg gris circulaire */}
                      <div className="relative h-40 w-40">

                        <div className="absolute inset-0 rounded-full bg-[#E5F3F5] scale-105" />

                        <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white">

                          <img className="h-full w-full object-cover" src={teacher.avatar} alt={teacher.name} />

                        </div>

                      </div>
                      <div>
                        <h3 className="font-['Nunito'] text-[24px] font-[900] text-[#065567]">
                          {teacher.name}
                        </h3>
                        {/* Role: Nunito Bold 14 (Pas d'uppercase) */}
                        <p className="mt-1 font-['Nunito'] text-[14px] font-bold text-[#FF8566]">
                          {teacher.role}
                        </p>
                      </div>

                      {/* Description: #065567, Noto Regular 16 */}
                      <p className="font-['Noto_Sans_Arabic'] text-[16px] font-normal leading-[1.8] text-[#065567]">
                        {teacher.description}
                      </p>

                      <div className="mt-auto flex flex-wrap justify-center gap-2">
                        {teacher.tags.map((tag) => (
                          <Badge 
                            key={tag} 
                            // Badge: Primary Ocean, Nunito Bold 11
                            className="bg-[#E5F3F5] text-[#065567] hover:bg-[#D4EAEB] border-0 font-['Nunito'] font-bold px-4 py-1.5 rounded-full text-[11px]"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dots Pagination */}
        <div className="mt-8 flex justify-center gap-3">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              onClick={() => setCurrentIndex(dot)}
              className={cn(
                "h-3 w-3 rounded-full transition-all duration-300",
                currentIndex === dot ? "w-8 bg-[#065567]" : "bg-[#E5F3F5]"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
"use client";

import { useNavigate } from "react-router-dom";
import { BookOpen, Clock, ArrowRight, Baby } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const programsData = [
  {
    id: 1,
    title: "Baraem Qabas",
    category: "Quran",
    ageRange: "Ages 3 - 5",
    description: "A playful introduction to Arabic through stories, sounds, and activities.",
    lessons: 5,
    weeks: 10,
    imageUrl: "/images/Vector 9.png"
  },
  {
    id: 2,
    title: "Rowad Qabas",
    category: "Arabic",
    ageRange: "Ages 6 - 9",
    description: "A playful introduction to Arabic through stories, sounds, and activities.",
    lessons: 8,
    weeks: 12,
    imageUrl: "/images/Vector 9.png"
  },
  {
    id: 3,
    title: "Baraem Qabas",
    category: "Quran",
    ageRange: "Ages 3 - 5",
    description: "A playful introduction to Arabic through stories, sounds, and activities.",
    lessons: 6,
    weeks: 10,
    imageUrl: "/images/Vector 9.png"
  }
];

export const Programs = () => {
  const navigate = useNavigate();

  // Redirection vers le composant TeacherProgramModule
  const handleCardClick = (programId: number) => {
    // Navigate to the teacher program details route inside the dashboard.
    navigate(`/dashboard/teacher/programs/${programId}`);
  };

  return (
    <div className="w-full font-['Nunito'] px-4 sm:px-6 md:px-0 space-y-6 animate-fade-in">
      
      {/* Grid responsive container */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        {programsData.map((program) => (
          
          /* COMPOSANT CARD (Déclenche la redirection au clic global) */
          <div 
            key={program.id} 
            onClick={() => handleCardClick(program.id)}
            className="relative w-full bg-white rounded-[28px] overflow-hidden shadow-[0_10px_35px_rgba(6,85,103,0.03)] border border-slate-100 flex flex-col p-4 sm:p-5 transition-all duration-300 hover:shadow-[0_16px_45px_rgba(6,85,103,0.06)] cursor-pointer select-none"
          >
            
            {/* Arrière-plan décoratif Vector 8 */}
            <img
              className="absolute inset-0 h-full w-full object-cover pointer-events-none z-0"
              alt="Vector background detail"
              src="/images/Vector 8.svg"
            />
            
            {/* INNER CONTENT */}
            <div className="relative z-10 flex flex-col h-full w-full">
              
              {/* IMAGE PRINCIPALE (Vector 9) */}
              <div className="relative w-full aspect-[4/3] sm:h-[220px] rounded-[22px] overflow-hidden mb-5 shrink-0">
                <img
                  className="h-full w-full object-cover"
                  alt={program.title}
                  src={program.imageUrl}
                />
                
                {/* Badge Tranche d'âge */}
                <div className="absolute top-0 left-0 z-20">
                  <Badge 
                    variant="secondary" 
                    className="bg-[#CADFDF]/85 hover:bg-[#CADFDF]/95 text-[#065567] text-[11px] font-extrabold px-3 py-1.5 rounded-full border-none flex items-center gap-1.5 backdrop-blur-[2px]"
                  >
                    <Baby size={13} className="text-[#10878B] stroke-[2.5]" />
                    {program.ageRange}
                  </Badge>
                </div>
              </div>
        
              {/* DETAILS TEXTUELS */}
              <div className="flex flex-col flex-grow px-1">
                
                {/* Type de programme */}
                <div className="mb-3">
                  <Badge 
                    variant="outline" 
                    className="border-[#10878B] text-[#10878B] text-[11px] font-bold px-3 py-0.5 rounded-full bg-transparent"
                  >
                    {program.category}
                  </Badge>
                </div>

                {/* Titre */}
                <h3 className="text-xl font-black tracking-tight text-[#065567] mb-2">
                  {program.title}
                </h3>

                {/* Description */}
                <p className="text-sm font-semibold leading-relaxed text-slate-400 mb-6">
                  {program.description}
                </p>

                {/* Informations Leçons & Semaines */}
                <div className="flex items-center gap-6 mb-6 mt-auto pt-2">
                  <div className="flex items-center gap-2 font-['Nunito'] text-[13px] font-bold text-[#065567]">
                    <BookOpen size={16} className="text-[#6BB4C1] stroke-[2.5]" />
                    <span>{program.lessons} Lessons</span>
                  </div>

                  <div className="flex items-center gap-2 font-['Nunito'] text-[13px] font-bold text-[#065567]">
                    <Clock size={16} className="text-[#6BB4C1] stroke-[2.5]" />
                    <span>{program.weeks} Weeks</span>
                  </div>
                </div>

              </div>

              {/* BOUTON EXPLORE PROGRAM */}
              <div className="w-full pt-1">
                <Button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleCardClick(program.id);
                  }}
                  className="group w-full h-11 rounded-full bg-[#10878b] text-white hover:bg-[#0c6b6e] active:bg-[#0a5658] transition-colors duration-200 shadow-none flex items-center justify-center gap-2"
                >
                  <span className="font-['Nunito'] text-[15px] font-extrabold tracking-wide">
                    Explore Program
                  </span>
                  <ArrowRight className="h-[16px] w-[16px] stroke-[2.5] transition-transform duration-200 ease-out group-hover:translate-x-1 group-active:translate-x-1.5" />
                </Button>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
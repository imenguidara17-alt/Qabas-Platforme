"use client";

import TeacherCard from "../../../components/ui/teacher-card";

interface Props {
  program?: any;
  handleTab?: (id: string) => void;
}

const teachersData = [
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
];

export const TeacherSection = (_props: Props): JSX.Element => {
  return (
    <section id="teacher" className="scroll-mt-24 w-full">
      
      {/* --- EN-TÊTE ÉTINCELLE (SPARK DESIGN SYSTEM) --- */}
      <div className="relative mb-6 pt-6 inline-block">
        <div className="absolute top-3 left-[-10px] flex h-5 w-6 pointer-events-none select-none">
          <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
        </div>
        <h2 className="font-['Nunito'] text-[22px] font-[700] text-[#f26649] tracking-[0.15em] leading-none">
          Teachers
        </h2>
      </div>

      {/* Description de la section */}
      <p className="max-w-4xl font-['Noto_Sans_Arabic'] text-[18px] font-normal leading-[1.75] text-tealed">
        Lessons are led by experienced Arabic teachers who know how to create a warm, playful learning environment. Your child will be guided by clear, gentle instruction that feels natural and encouraging.
      </p>

      {/* --- GRILLE CENTRÉE (Ajout de justify-center et max-w-none ou mx-auto) --- */}
      <div className="mt-12 flex justify-center w-full">
        <div className="grid gap-8 sm:grid-cols-2 w-full max-w-4xl justify-center">
          {teachersData.map((teacher, index) => (
            <TeacherCard
              key={index}
              name={teacher.name}
              role={teacher.role}
              description={teacher.description}
              avatar={teacher.avatar}
              tags={teacher.tags}
              className="w-full max-w-[380px] mx-auto text-left items-start" 
            />
          ))}
        </div>
      </div>

    </section>
  );
};

export default TeacherSection;
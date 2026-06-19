"use client";
import { Trash, Pencil } from "lucide-react";
import { motion } from "framer-motion";

interface ScheduledSessionItem {
  id: string;
  dateStr: string;   
  timeStr: string;   
  title: string;     
  program: string;   
  className: string; 
  accentColor: string; 
  badgeBg: string;
  badgeTextColor: string;
}

const scheduledSessionsData: ScheduledSessionItem[] = [
  {
    id: "sch-1",
    dateStr: "MAY 29",
    timeStr: "09:00 AM",
    title: "Quran Memorization",
    program: "Hufaz Qabas",
    className: "Group C",
    accentColor: "border-[#10878B]",
    badgeBg: "bg-[#FEE2E2]",
    badgeTextColor: "text-[#C24127]",
  },
  {
    id: "sch-2",
    dateStr: "MAY 29",
    timeStr: "11:00 AM",
    title: "Tajweed Warmup",
    program: "Baraem Qabas",
    className: "Group A",
    accentColor: "border-[#EFC358]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
  {
    id: "sch-3",
    dateStr: "MAY 29",
    timeStr: "11:30 AM",
    title: "Arabic Dictation",
    program: "Rowad Qabas",
    className: "Group B",
    accentColor: "border-[#4BBD97]",
    badgeBg: "bg-[#E2F6F0]",
    badgeTextColor: "text-[#339474]",
  },
  {
    id: "sch-4",
    dateStr: "MAY 30",
    timeStr: "11:00 AM",
    title: "Sprouts Lesson",
    program: "Baraem Qabas",
    className: "Group B",
    accentColor: "border-[#4BBD97]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
];

export const TeacherProgramScheduledSessions = () => {
  return (
    <div className="space-y-6 font-['Nunito']">
      
      {/* SECTION TITRE ÉPURÉE SANS LE BOUTON DE DE LA PHOTO image_005635.png */}
      <div>
        <h3 className="text-xl font-black text-[#065567]">Scheduled Sessions</h3>
        <p className="text-xs font-bold text-slate-400 mt-0.5">
          Manage your upcoming live classes and student programs
        </p>
      </div>

      {/* ZONE TABLEAU DE BORD ACCORDÉE À L'IMAGE Schedueled session.jpg */}
      <div className="w-full bg-transparent overflow-x-auto scrollbar-none pt-2">
        <div className="min-w-[800px] space-y-3">
          
          {/* EN-TÊTES DE COLONNES */}
          <div className="grid grid-cols-[150px_1fr_180px_120px_100px] px-6 select-none">
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Date & Time</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Session Title</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Program Title</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Class</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase text-center">Action</span>
          </div>

          {/* LISTE DES SESSIONS */}
          <div className="space-y-2.5">
            {scheduledSessionsData.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04, duration: 0.2 }}
                className={`grid grid-cols-[150px_1fr_180px_120px_100px] items-center bg-white px-6 py-4 rounded-[20px] border border-slate-100/60 shadow-[0_4px_20px_rgba(6,85,103,0.008)] border-l-[3px] ${session.accentColor} transition-all hover:shadow-[0_6px_24px_rgba(6,85,103,0.02)]`}
              >
                {/* DATE & TIME */}
                <div className="flex flex-col">
                  <span className="text-xs font-black text-[#065567] tracking-tight">
                    {session.dateStr}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5">
                    {session.timeStr}
                  </span>
                </div>

                {/* TITLE */}
                <div>
                  <h4 className="text-sm font-black text-[#065567] tracking-tight">
                    {session.title}
                  </h4>
                </div>

                {/* PROGRAM CAPSULE */}
                <div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black tracking-wide ${session.badgeBg} ${session.badgeTextColor}`}>
                    {session.program}
                  </div>
                </div>

                {/* CLASS GROUP */}
                <div>
                  <span className="text-xs font-bold text-[#4A7D88]">
                    {session.className}
                  </span>
                </div>

                {/* BOUTONS ACTIONS ACCORDÉS À L'IMAGE (ICÔNES PLEINES) */}
                <div className="flex items-center justify-center gap-2">
                  <button 
                    title="Edit Session"
                    className="w-8 h-8 rounded-full bg-[#E5F3F5] hover:bg-[#d4ebed] text-[#10878B] flex items-center justify-center transition-colors border border-transparent active:scale-95"
                  >
                    <Pencil size={12} className="fill-current" />
                  </button>
                  <button 
                    title="Delete Session"
                    className="w-8 h-8 rounded-full bg-[#FEE2E2] hover:bg-[#fecaca] text-[#F26649] flex items-center justify-center transition-colors border border-transparent active:scale-95"
                  >
                    <Trash size={12} className="fill-current" />
                  </button>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};
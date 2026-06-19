"use client";
import { Trash, Pencil, Share2, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface RecordedSessionItem {
  id: string;
  title: string;       
  className: string;   
  dateStr: string;     
  timeStr: string;     
  linkedLesson: string;
  duration: string;    
  accentColor: string; 
  badgeBg: string;
  badgeTextColor: string;
}

const recordedSessionsData: RecordedSessionItem[] = [
  {
    id: "rec-1",
    title: "Surah Fajr Review",
    className: "Class B",
    dateStr: "OCT 24",
    timeStr: "09:00 AM",
    linkedLesson: "Alphabet Basic",
    duration: "45min",
    accentColor: "border-[#10878B]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
  {
    id: "rec-2",
    title: "Surah Fajr Review",
    className: "Class B",
    dateStr: "OCT 24",
    timeStr: "09:00 AM",
    linkedLesson: "Alphabet Basic",
    duration: "45min",
    accentColor: "border-[#10878B]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
  {
    id: "rec-3",
    title: "Surah Fajr Review",
    className: "Class B",
    dateStr: "OCT 24",
    timeStr: "09:00 AM",
    linkedLesson: "Alphabet Basic",
    duration: "45min",
    accentColor: "border-[#10878B]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
  {
    id: "rec-4",
    title: "Surah Fajr Review",
    className: "Class B",
    dateStr: "OCT 24",
    timeStr: "09:00 AM",
    linkedLesson: "Alphabet Basic",
    duration: "45min",
    accentColor: "border-[#10878B]",
    badgeBg: "bg-[#FFFBEB]",
    badgeTextColor: "text-[#A17C2A]",
  },
];

export const TeacherProgramRecordedSessions = () => {
  return (
    <div className="space-y-6 font-['Nunito']">
      
      {/* SECTION TITRE ÉPURÉE SANS LE BOUTON UPLOAD RECORD */}
      <div>
        <h3 className="text-xl font-black text-[#065567]">Recorded Sessions</h3>
        <p className="text-xs font-bold text-slate-400 mt-0.5">
          Sessions that have already finished and are available for replay
        </p>
      </div>

      {/* DISPOSITION EN GRILLE TABULAIRE */}
      <div className="w-full bg-transparent overflow-x-auto scrollbar-none pt-2">
        <div className="min-w-[900px] space-y-3">
          
          {/* EN-TÊTES DE COLONNES */}
          <div className="grid grid-cols-[1fr_120px_140px_160px_120px_120px] px-6 select-none">
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Session Title</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Class</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Date</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Linked Lesson</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Duration</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase text-center">Action</span>
          </div>

          {/* LISTE DES RECORDINGS */}
          <div className="space-y-2.5">
            {recordedSessionsData.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04, duration: 0.2 }}
                className={`grid grid-cols-[1fr_120px_140px_160px_120px_120px] items-center bg-white px-6 py-4 rounded-[20px] border border-slate-100/60 shadow-[0_4px_20px_rgba(6,85,103,0.008)] border-l-[3px] ${session.accentColor} transition-all hover:shadow-[0_6px_24px_rgba(6,85,103,0.02)]`}
              >
                {/* SESSION TITLE */}
                <div>
                  <h4 className="text-sm font-black text-[#065567] tracking-tight">
                    {session.title}
                  </h4>
                </div>

                {/* CLASS */}
                <div>
                  <span className="text-xs font-bold text-[#4A7D88]">
                    {session.className}
                  </span>
                </div>

                {/* DATE & TIME */}
                <div className="flex flex-col">
                  <span className="text-xs font-black text-[#065567] tracking-tight">
                    {session.dateStr}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5">
                    {session.timeStr}
                  </span>
                </div>

                {/* LINKED LESSON CAPSULE */}
                <div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black tracking-wide ${session.badgeBg} ${session.badgeTextColor}`}>
                    {session.linkedLesson}
                  </div>
                </div>

                {/* DURATION WITH MINUTE ICON */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#4A7D88]">
                  <Clock size={13} className="text-[#4A7D88] stroke-[2.5]" />
                  <span>{session.duration}</span>
                </div>

                {/* TRIPLE BOUTONS ACTIONS (FILLED) */}
                <div className="flex items-center justify-center gap-1.5">
                  <button 
                    title="Share Link"
                    className="w-7 h-7 rounded-full bg-[#E2F6F0] hover:bg-[#d1f0e6] text-[#4BBD97] flex items-center justify-center transition-colors border border-transparent active:scale-95"
                  >
                    <Share2 size={11} className="fill-current" />
                  </button>
                  <button 
                    title="Edit Record"
                    className="w-7 h-7 rounded-full bg-[#E5F3F5] hover:bg-[#d4ebed] text-[#10878B] flex items-center justify-center transition-colors border border-transparent active:scale-95"
                  >
                    <Pencil size={11} className="fill-current" />
                  </button>
                  <button 
                    title="Delete Record"
                    className="w-7 h-7 rounded-full bg-[#FEE2E2] hover:bg-[#fecaca] text-[#F26649] flex items-center justify-center transition-colors border border-transparent active:scale-95"
                  >
                    <Trash size={11} className="fill-current" />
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
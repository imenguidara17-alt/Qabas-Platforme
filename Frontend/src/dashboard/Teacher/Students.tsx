"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, BookOpen, Clock, Award, X } from "lucide-react";

interface StudentItem {
  id: string;
  name: string;
  program: string;
  className: string;
  progress: number;
  progressColor: string;
  progressBg: string;
  lastActiveTime: string;
  lastActiveLesson: string;
  statusLabel: "Needs Attention" | "In Progress" | "On Track";
  statusBg: string;
  statusTextColor: string;
  avatarUrl?: string;
}

const studentsData: StudentItem[] = [
  {
    id: "std-1",
    name: "Omar Farouk",
    program: "Barem Qabas",
    className: "Class B",
    progress: 30,
    progressColor: "bg-[#F26649]",
    progressBg: "bg-[#FEE2E2]",
    lastActiveTime: "3 Days ago",
    lastActiveLesson: "Tajweed Level 2",
    statusLabel: "Needs Attention",
    statusBg: "bg-[#FEE2E2]",
    statusTextColor: "text-[#C24127]",
  },
  {
    id: "std-2",
    name: "Omar Farouk",
    program: "Barem Qabas",
    className: "Class B",
    progress: 60,
    progressColor: "bg-[#EFC358]",
    progressBg: "bg-[#FFFBEB]",
    lastActiveTime: "3 Days ago",
    lastActiveLesson: "Tajweed Level 2",
    statusLabel: "In Progress",
    statusBg: "bg-[#FFFBEB]",
    statusTextColor: "text-[#A17C2A]",
  },
  {
    id: "std-3",
    name: "Omar Farouk",
    program: "Barem Qabas",
    className: "Class B",
    progress: 80,
    progressColor: "bg-[#4BBD97]",
    progressBg: "bg-[#E2F6F0]",
    lastActiveTime: "3 Days ago",
    lastActiveLesson: "Tajweed Level 2",
    statusLabel: "On Track",
    statusBg: "bg-[#E2F6F0]",
    statusTextColor: "text-[#339474]",
  },
];

export const TeacherStudents = () => {
  const [selectedStudent, setSelectedStudent] = useState<StudentItem | null>(null);

  return (
    <div className="space-y-6 font-['Nunito'] w-full relative min-h-[calc(100vh-120px)]">
      
      {/* EN-TÃŠTE PRINCIPALE */}
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-black text-[#065567]">Students</h3>
        <p className="text-xs font-bold text-slate-400">
          Monitor your learners, tracking progress bars, activity logs, and personal performance.
        </p>
      </div>

      {/* CONTENEUR PLEINE LARGEUR */}
      <div className="w-full space-y-4">
        
        {/* GRILLE D'EN-TÃŠTE DE COLONNES */}
        <div className="grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_1fr_1fr] gap-6 px-8 select-none mb-1">
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Student Name</span>
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Program & Class</span>
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Progress</span>
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Last Activity</span>
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Status</span>
          <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase text-right pr-4">Actions</span>
        </div>

        {/* LISTE D'Ã‰TUDIANTS STYLE "SESSIONS" (Hauteur fixe min-h-[88px] et transitions fluides) */}
        <div className="space-y-3">
          {studentsData.map((student, index) => {
            const isSelected = selectedStudent?.id === student.id;
            return (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.25 }}
                className={`grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_1fr_1fr] gap-6 items-center px-8 min-h-[88px] py-3 rounded-[24px] border transition-all duration-200 cursor-pointer
                  ${isSelected 
                    ? "bg-[#4D5630] border-transparent shadow-[0_12px_24px_rgba(77,86,48,0.15)] text-white" 
                    : "bg-white border-slate-100/80 hover:border-[#4D5630]/40 hover:shadow-[0_6px_20px_rgba(6,85,103,0.015)] text-[#065567]"
                  }`}
                onClick={() => setSelectedStudent(student)}
              >
                {/* STUDENT NAME */}
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 overflow-hidden border transition-colors
                    ${isSelected ? "bg-white/10 border-white/20 text-white" : "bg-slate-100 border-slate-200/50 text-slate-400"}`}>
                    {student.avatarUrl ? (
                      <img src={student.avatarUrl} alt={student.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={20} className={isSelected ? "text-white" : "text-[#4A7D88]"} />
                    )}
                  </div>
                  <span className={`text-sm font-black tracking-tight transition-colors ${isSelected ? "text-white" : "text-[#065567]"}`}>
                    {student.name}
                  </span>
                </div>

                {/* PROGRAM & CLASS */}
                <div className="flex flex-col">
                  <span className={`text-xs font-black tracking-tight ${isSelected ? "text-white" : "text-[#065567]"}`}>{student.program}</span>
                  <span className={`text-[10px] font-bold mt-0.5 ${isSelected ? "text-white/70" : "text-slate-400"}`}>{student.className}</span>
                </div>

                {/* PROGRESS BAR */}
                <div className="flex flex-col pr-6">
                  <div className={`flex items-center justify-end text-[10px] font-black mb-1 pr-0.5 ${isSelected ? "text-white" : "text-[#065567]"}`}>
                    {student.progress}%
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden transition-colors ${isSelected ? "bg-white/20" : student.progressBg}`}>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${student.progress}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`h-full rounded-full ${isSelected ? "bg-white" : student.progressColor}`}
                    />
                  </div>
                </div>

                {/* LAST ACTIVITY */}
                <div className="flex flex-col">
                  <span className={`text-xs font-black tracking-tight ${isSelected ? "text-white" : "text-[#065567]"}`}>{student.lastActiveTime}</span>
                  <span className={`text-[10px] font-bold mt-0.5 ${isSelected ? "text-white/70" : "text-slate-400"}`}>{student.lastActiveLesson}</span>
                </div>

                {/* STATUS BADGE */}
                <div>
                  <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[10px] font-black tracking-wide transition-all
                    ${isSelected 
                      ? "bg-white/15 text-white backdrop-blur-md" 
                      : `${student.statusBg} ${student.statusTextColor}`
                    }`}
                  >
                    {student.statusLabel}
                  </div>
                </div>

                {/* ACTION BUTTON */}
                <div className="flex justify-end pr-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className={`px-5 py-2 rounded-full text-[11px] font-black tracking-tight transition-all active:scale-95 border
                      ${isSelected 
                        ? "bg-white text-[#4D5630] border-transparent shadow-sm" 
                        : "bg-[#E5F3F5] text-[#065567] border-transparent hover:bg-[#d4ebed]"
                      }`}
                  >
                    View Student
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* FENÃŠTRE VERTICALE Ã€ DROITE (DRAWER SLIDE-OVER) */}
      <AnimatePresence>
        {selectedStudent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px] z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-full sm:w-[460px] bg-white shadow-[-10px_0_40px_rgba(6,85,103,0.08)] z-50 flex flex-col p-6 sm:p-8 border-l border-slate-100"
            >
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#E5F3F5] flex items-center justify-center text-[#065567] font-black border border-[#10878B]/10">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="text-base font-black text-[#065567] leading-tight">{selectedStudent.name}</h4>
                    <p className="text-[11px] font-bold text-slate-400 mt-0.5">{selectedStudent.program} â€¢ {selectedStudent.className}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedStudent(null)}
                  className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 space-y-6 scrollbar-none">
                <div className="bg-[#FBFDFD] rounded-24 p-5 border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#065567]">Global Tracking</span>
                    <span className={`px-3 py-0.5 rounded-full text-[9px] font-black ${selectedStudent.statusBg} ${selectedStudent.statusTextColor}`}>
                      {selectedStudent.statusLabel}
                    </span>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-black text-[#065567] mb-2">
                      <span>Curriculum Completion</span>
                      <span>{selectedStudent.progress}%</span>
                    </div>
                    <div className={`w-full h-2.5 ${selectedStudent.progressBg} rounded-full overflow-hidden`}>
                      <div className={`h-full ${selectedStudent.progressColor} rounded-full`} style={{ width: `${selectedStudent.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white p-4 rounded-20 border border-slate-100 flex items-center gap-4.5 shadow-[0_2px_10px_rgba(0,0,0,0.01)]">
                    <div className="w-10 h-10 rounded-xl bg-[#E2F6F0] text-[#339474] flex items-center justify-center shrink-0">
                      <BookOpen size={18} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400">Verses Memorized</div>
                      <div className="text-sm font-black text-[#065567]">142 Verses</div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-20 border border-slate-100 flex items-center gap-4.5 shadow-[0_2px_10px_rgba(0,0,0,0.01)]">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F3F5] text-[#10878B] flex items-center justify-center shrink-0">
                      <Clock size={18} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400">Live Attendance Rate</div>
                      <div className="text-sm font-black text-[#065567]">94% Presence</div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-20 border border-slate-100 flex items-center gap-4.5 shadow-[0_2px_10px_rgba(0,0,0,0.01)]">
                    <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] text-[#A17C2A] flex items-center justify-center shrink-0">
                      <Award size={18} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400">Current Rank Tier</div>
                      <div className="text-sm font-black text-[#065567]">Qabas Star Medal</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-24 border border-slate-100 shadow-[0_2px_12px_rgba(6,85,103,0.005)]">
                  <div className="flex items-center justify-between mb-6">
                    <h5 className="text-xs font-black text-[#065567]">Weekly Attendance Flow</h5>
                    <span className="text-[9px] font-black text-[#10878B] bg-[#E5F3F5] px-2.5 py-0.5 rounded-full">Current Module</span>
                  </div>

                  <div className="h-32 flex items-end justify-between gap-3 px-1 pt-2 border-b border-slate-100">
                    {[
                      { day: "Mon", height: "40%" },
                      { day: "Tue", height: "70%" },
                      { day: "Wed", height: "55%" },
                      { day: "Thu", height: "90%" },
                      { day: "Fri", height: "85%" },
                    ].map((bar, bIdx) => (
                      <div key={bIdx} className="flex-1 flex flex-col items-center h-full justify-end group">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#065567] text-white text-[8px] font-bold px-1.5 py-0.5 rounded mb-1 pointer-events-none">
                          {bar.height}
                        </div>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: bar.height }}
                          transition={{ delay: bIdx * 0.04, duration: 0.35 }}
                          className="w-full bg-[#10878B] rounded-t-md group-hover:bg-[#4BBD97] transition-colors"
                        />
                        <span className="text-[10px] font-bold text-slate-400 mt-2 block select-none">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-20 border border-slate-100/80 text-xs text-[#4A7D88] space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-200/40 pb-2">
                    <span className="font-black text-[#065567]">Instructor Observations</span>
                  </div>
                  <p className="font-medium italic text-slate-500 leading-relaxed">
                    "Excellent engagement during the final Tajweed rules review. Pronunciation of heavy letters is improving significantly. Needs regular practice on Surah Fajr connection."
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

"use client";

import * as React from "react";
import { Plus, UploadCloud, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../components/ui/button";
import { TeacherProgramScheduledSessions } from "./TeacherProgramScheduledSessions";
import { TeacherProgramRecordedSessions } from "./TeacherProgramRecordedSessions";
import { ScheduleSessionModal, type ScheduleSessionData } from "./modals/ScheduleSessionModal";
import { UploadRecordingModal, type UploadRecordingData } from "./modals/UploadRecordingModal";

const calendarTabs = [
  { id: "calendar", label: "Calendar" },
  { id: "scheduled", label: "Scheduled Sessions" },
  { id: "recorded", label: "Recorded Sessions" },
];

const HOURS = Array.from({ length: 11 }, (_, i) => i + 8); // 08:00 ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â  18:00

const DAY_KEY_TO_INDEX: Record<string, number> = {
  MON: 0, TUE: 1, WED: 2, THU: 3, FRI: 4, SAT: 5, SUN: 6,
};

const SESSION_COLOR_CYCLE = [
  { dotColor: "bg-[#10878B]", labelBg: "bg-[#E5F3F5]", labelBorder: "border-[#10878B]", labelTextColor: "text-[#4A7D88]",  cardBg: "bg-[#E5F3F5]", cardBorder: "border-[#10878B]/20", textColor: "text-[#065567]"  },
  { dotColor: "bg-[#4BBD97]", labelBg: "bg-[#E2F6F0]", labelBorder: "border-[#4BBD97]", labelTextColor: "text-[#339474]",  cardBg: "bg-[#E2F6F0]", cardBorder: "border-[#4BBD97]/20", textColor: "text-[#339474]"  },
  { dotColor: "bg-[#EFC358]", labelBg: "bg-[#FFFBEB]", labelBorder: "border-[#EFC358]", labelTextColor: "text-[#A17C2A]",  cardBg: "bg-[#FFFBEB]", cardBorder: "border-[#EFC358]/20", textColor: "text-[#A17C2A]"  },
  { dotColor: "bg-[#F26649]", labelBg: "bg-[#FEE2E2]", labelBorder: "border-[#F26649]", labelTextColor: "text-[#C24127]",  cardBg: "bg-[#FEE2E2]", cardBorder: "border-[#F26649]/20", textColor: "text-[#C24127]"  },
];

function parseTime24(timeStr: string): string {
  const [timePart, period] = timeStr.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function addMinutesToTime(time24: string, mins: number): string {
  const [h, m] = time24.split(":").map(Number);
  const total = h * 60 + m + mins;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

interface UnifiedSession {
  id: string;
  time: string;       
  startTime: string;  // "HH:MM"
  durationMin: number; // Entre 20 et 60 minutes
  title: string;
  className: string;
  program: string;
  date: string;       // "YYYY-MM-DD"
  dotColor: string;
  labelBg: string;
  labelBorder: string;
  labelTextColor: string;
  cardBg: string;
  cardBorder: string;
  textColor: string;
}

const initialSessions: UnifiedSession[] = [
  {
    id: "s1",
    time: "10:00 - 10:30",
    startTime: "10:00",
    durationMin: 30,
    title: "Review Surah Fajr",
    className: "Group A",
    program: "Baraem Qabas",
    date: "2026-05-25", // Mon 25
    dotColor: "bg-[#10878B]",
    labelBg: "bg-[#E5F3F5]",
    labelBorder: "border-[#10878B]",
    labelTextColor: "text-[#4A7D88]",
    cardBg: "bg-[#E5F3F5]",
    cardBorder: "border-[#10878B]/20",
    textColor: "text-[#065567]",
  },
  {
    id: "s2",
    time: "12:00 - 12:30",
    startTime: "12:00",
    durationMin: 30,
    title: "Arabic Letters",
    className: "Group B",
    program: "Rowad Qabas",
    date: "2026-05-26", // Tue 26
    dotColor: "bg-[#4BBD97]",
    labelBg: "bg-[#E2F6F0]",
    labelBorder: "border-[#4BBD97]",
    labelTextColor: "text-[#339474]",
    cardBg: "bg-[#E2F6F0]",
    cardBorder: "border-[#4BBD97]/20",
    textColor: "text-[#339474]",
  },
  
  // --- SESSIONS DU JOUR ACTUEL (FRIDAY, MAY 29, 2026) ---
  {
    id: "s3",
    time: "09:00 - 09:45",
    startTime: "09:00",
    durationMin: 45,
    title: "Quran Memorization",
    className: "Group C",
    program: "Hufaz Qabas",
    date: "2026-05-29", 
    dotColor: "bg-[#10878B]",
    labelBg: "bg-[#E5F3F5]",
    labelBorder: "border-[#10878B]",
    labelTextColor: "text-[#4A7D88]",
    cardBg: "bg-[#E5F3F5]",
    cardBorder: "border-[#10878B]/20",
    textColor: "text-[#065567]",
  },
  {
    id: "s4",
    time: "11:00 - 11:20",
    startTime: "11:00",
    durationMin: 20, 
    title: "Tajweed Warmup",
    className: "Group A",
    program: "Baraem Qabas",
    date: "2026-05-29", 
    dotColor: "bg-[#EFC358]",
    labelBg: "bg-[#FFFBEB]",
    labelBorder: "border-[#EFC358]",
    labelTextColor: "text-[#A17C2A]",
    cardBg: "bg-[#FFFBEB]",
    cardBorder: "border-[#EFC358]/20",
    textColor: "text-[#A17C2A]",
  },
  {
    id: "s5",
    time: "11:30 - 12:00",
    startTime: "11:30",
    durationMin: 30,
    title: "Arabic Dictation",
    className: "Group B",
    program: "Rowad Qabas",
    date: "2026-05-29", 
    dotColor: "bg-[#4BBD97]",
    labelBg: "bg-[#E2F6F0]",
    labelBorder: "border-[#4BBD97]",
    labelTextColor: "text-[#339474]",
    cardBg: "bg-[#E2F6F0]",
    cardBorder: "border-[#4BBD97]/20",
    textColor: "text-[#339474]",
  },
  {
    id: "s6",
    time: "14:00 - 15:00",
    startTime: "14:00",
    durationMin: 60,
    title: "Islamic Stories & Akhlaq",
    className: "Class A",
    program: "Baraem Qabas",
    date: "2026-05-29", 
    dotColor: "bg-[#F26649]",
    labelBg: "bg-[#FEE2E2]",
    labelBorder: "border-[#F26649]",
    labelTextColor: "text-[#C24127]",
    cardBg: "bg-[#FEE2E2]",
    cardBorder: "border-[#F26649]/20",
    textColor: "text-[#C24127]",
  },
  
  // --- FIN DES SESSIONS DU JOUR ACTUEL ---

  {
    id: "s7",
    time: "11:00 - 11:30",
    startTime: "11:00",
    durationMin: 30,
    title: "Sprouts Group B",
    className: "Group B",
    program: "Baraem Qabas",
    date: "2026-05-30", // Sat 30
    dotColor: "bg-[#4BBD97]",
    labelBg: "bg-[#E2F6F0]",
    labelBorder: "border-[#4BBD97]",
    labelTextColor: "text-[#339474]",
    cardBg: "bg-[#E2F6F0]",
    cardBorder: "border-[#4BBD97]/20",
    textColor: "text-[#339474]",
  }
];

export const TeacherCalendar = () => {
  const [activeTab, setActiveTab] = React.useState("calendar");
  const [currentDate, setCurrentDate] = React.useState(new Date("2026-05-29"));
  const [isScheduleModalOpen, setIsScheduleModalOpen] = React.useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);
  const [sessions, setSessions] = React.useState<UnifiedSession[]>(initialSessions);

  const handleScheduleSession = (data: ScheduleSessionData) => {
    const durationMin  = parseInt(data.duration, 10);
    const startTime24  = parseTime24(data.time);
    const endTime24    = addMinutesToTime(startTime24, durationMin);
    const dayIndex     = DAY_KEY_TO_INDEX[data.dayKey] ?? 0;
    const date         = weekDays[dayIndex]?.key ?? "";
    const colors       = SESSION_COLOR_CYCLE[sessions.length % SESSION_COLOR_CYCLE.length];
    const newSession: UnifiedSession = {
      id:          `s-${Date.now()}`,
      time:        `${startTime24} - ${endTime24}`,
      startTime:   startTime24,
      durationMin,
      title:       data.title,
      className:   data.group,
      program:     data.group,
      date,
      ...colors,
    };
    setSessions(prev => [...prev, newSession]);
  };
  const handleUploadRecording = (_data: UploadRecordingData) => { /* ready for backend */ };

  const weekDays = React.useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    return Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return {
        key: date.toISOString().split("T")[0],
        label: date.toLocaleDateString("en-US", { weekday: "short" }),
        dateStr: date.getDate().toString(),
      };
    });
  }, [currentDate]);

  // Date actuelle fixÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â©e sur le 29 Mai 2026 pour matcher la base de donnÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â©es de test
  const todayString = "2026-05-29";

  // Tri chronologique des sessions pour le panneau de gauche
  const todaysSessions = React.useMemo(() => {
    return sessions
      .filter((session) => session.date === todayString)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [todayString, sessions]);

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const getSessionStyles = (startTime: string, durationMin: number) => {
    const [hours, minutes] = startTime.split(":").map(Number);
    const startFromHourGrid = hours - 8;
    const totalStartMinutes = startFromHourGrid * 60 + minutes;
    
    const rowHeight = 64; 
    const minuteHeight = rowHeight / 60;

    const top = totalStartMinutes * minuteHeight; 
    const height = durationMin * minuteHeight;

    return { top: `${top}px`, height: `${height}px` };
  };

  const currentMonthLabel = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="space-y-6 font-['Nunito']">
      <ScheduleSessionModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSchedule={handleScheduleSession}
      />
      <UploadRecordingModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUploadRecording}
      />

      {/* HEADER ACTIONS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black text-[#065567]">Calendar</h2>
          
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200/40">
            <button onClick={handlePrevWeek} className="p-1.5 rounded-full hover:bg-white text-[#065567] transition-colors">
              <ChevronLeft size={16} className="stroke-[2.5]" />
            </button>
            <span className="text-xs font-black text-[#065567] px-2 min-w-[90px] text-center">
              {currentMonthLabel}
            </span>
            <button onClick={handleNextWeek} className="p-1.5 rounded-full hover:bg-white text-[#065567] transition-colors">
              <ChevronRight size={16} className="stroke-[2.5]" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
          <Button variant="outline" onClick={() => setIsUploadModalOpen(true)} className="rounded-full border-slate-200 hover:bg-slate-50 text-[#065567] font-black text-xs px-5 h-10 flex items-center gap-1.5 shadow-none transition-colors">
            <UploadCloud size={16} className="text-[#065567] stroke-[2.5]" />
            <span>Upload Record</span>
          </Button>
          <Button onClick={() => setIsScheduleModalOpen(true)} className="rounded-full bg-[#10878B] text-white hover:bg-[#0c6b6e] font-black text-xs px-5 h-10 flex items-center gap-1.5 shadow-none transition-colors">
            <Plus size={16} className="stroke-[2.5]" />
            <span>Add new Session</span>
          </Button>
        </div>
      </div>

      {/* TABS CAPSULES */}
      <div className="bg-slate-100/70 p-1.5 rounded-2xl flex items-center gap-1 w-fit border border-slate-200/30">
        {calendarTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-xl px-5 py-2 text-xs font-black tracking-wide transition-all ${
                isActive ? "text-[#065567] shadow-sm" : "text-slate-400 hover:text-[#065567]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCalendarTab"
                  className="absolute inset-0 bg-white rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* MAIN VIEW SYSTEM */}
      <div className="pt-2">
        <AnimatePresence mode="wait">
          {activeTab === "calendar" && (
            <motion.div
              key="calendar-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="flex flex-col lg:flex-row items-start gap-6 w-full"
            >
              
              {/* ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ GAUCHE : TODAY'S SCHEDULE (350*605PX - MULTIPLES SESSIONS DYNAMIQUES) */}
              <div 
                style={{ width: "350px", height: "605px" }}
                className="shrink-0 bg-white border border-slate-100/70 rounded-[32px] p-6 shadow-[0_12px_35px_rgba(6,85,103,0.015)] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between pb-3 shrink-0">
                  <h3 className="text-lg font-black text-[#065567]">Today's Schedule</h3>
                  <span className="text-[10px] font-black text-[#7EA9A9] tracking-wide bg-[#E2EDEE]/60 px-3 py-1 rounded-full uppercase">
                    Fri, 29 May
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto pr-1 py-2 scrollbar-none">
                  {todaysSessions.length > 0 ? (
                    <div className="relative border-l-2 border-dashed border-slate-100 pl-6 ml-2 space-y-7">
                      {todaysSessions.map((session) => (
                        <div key={session.id} className="relative group">
                          <div className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-white ring-4 ring-white ${session.dotColor}`} />
                          <div className="space-y-1.5">
                            <span className="text-slate-400 text-[11px] font-black block">{session.time}</span>
                            <h4 className="text-sm font-black text-[#065567] tracking-tight">{session.title}</h4>
                            <p className="text-xs font-bold text-slate-400">({session.className})</p>
                            <div className="pt-1">
                              <div className={`inline-flex items-center px-3 py-1 rounded border-l-4 ${session.labelBg} ${session.labelBorder} text-[11px] font-black ${session.labelTextColor}`}>
                                {session.program}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-4">
                      <p className="text-sm font-bold text-slate-400">No sessions scheduled for today.</p>
                    </div>
                  )}
                </div>

                <div className="pt-4 shrink-0">
                  <Button className="w-full rounded-full bg-[#10878B] hover:bg-[#0c6b6e] text-white font-black text-xs h-10 transition-colors shadow-none">
                    View All Sessions
                  </Button>
                </div>
              </div>

              {/* ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ DROITE : GRILLE DE L'AGENDA COMPLET */}
              <div 
                style={{ height: "605px" }}
                className="flex-1 w-full bg-white border border-slate-100/70 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.015)] overflow-hidden flex flex-col"
              >
                <div className="overflow-x-auto overflow-y-auto flex-1">
                  <div className="min-w-[1000px] relative flex flex-col">
                    
                    {/* EN-TÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â TE DE LA GRILLE */}
                    <div className="grid grid-cols-[60px_repeat(7,1fr)] sticky top-0 z-20 backdrop-blur-sm border-b border-slate-100">
                      <div className="bg-[#E2EDEE]/40 p-4 flex items-center justify-center border-r border-slate-100 text-[#10878B]">
                        <Clock size={15} className="stroke-[2.5]" />
                      </div>
                      
                      {weekDays.map((day) => {
                        const isToday = todayString === day.key;
                        return (
                          <div 
                            key={day.key} 
                            className={`p-3 text-center flex flex-col items-center justify-center border-r border-slate-100 last:border-r-0 ${
                              isToday ? "bg-[#10878B]/5" : "bg-[#E2EDEE]/40"
                            }`}
                          >
                            <span className={`text-[11px] font-bold uppercase tracking-wide ${isToday ? "text-[#10878B]" : "text-[#4A7D88]"}`}>
                              {day.label}
                            </span>
                            <span className={`text-xs font-black mt-0.5 px-2 py-0.5 rounded-full ${
                              isToday ? "bg-[#10878B] text-white" : "text-[#065567]"
                            }`}>
                              {day.dateStr}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* CORPS DE LA GRILLE */}
                    <div className="grid grid-cols-[60px_repeat(7,1fr)] relative isolate">
                      
                      {/* COLONNE DES HEURES */}
                      <div className="flex flex-col bg-white border-r border-slate-100 select-none">
                        {HOURS.map((hour) => (
                          <div key={hour} className="h-16 text-[10px] font-black text-slate-400 text-center pt-2 border-b border-slate-100/60 last:border-b-0">
                            {hour < 10 ? `0${hour}:00` : `${hour}:00`}
                          </div>
                        ))}
                      </div>

                      {/* LES 7 COLONNES DE JOURS */}
                      {weekDays.map((day) => {
                        const daySessions = sessions.filter((s) => s.date === day.key);

                        return (
                          <div key={day.key} className="relative flex flex-col border-r border-slate-100 last:border-r-0 min-h-full">
                            
                            {/* Lignes horizontales en arriÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¨re-plan */}
                            {HOURS.map((hour) => (
                              <div key={hour} className="h-16 border-b border-slate-100/60 last:border-b-0" />
                            ))}

                            {/* INTEGRATION DES CARTES DYNAMIQUE */}
                            {daySessions.map((session, index) => {
                              const pos = getSessionStyles(session.startTime, session.durationMin);

                              return (
                                <motion.div
                                  key={session.id}
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: index * 0.03, duration: 0.2 }}
                                  style={{
                                    top: pos.top,
                                    height: pos.height,
                                    minHeight: "38px" 
                                  }}
                                  className={`absolute left-1.5 right-1.5 p-2 rounded-xl border ${session.cardBg} ${session.cardBorder} flex flex-col justify-center overflow-hidden shadow-sm transition-transform hover:scale-[1.02] z-10 cursor-pointer`}
                                >
                                  <div className="space-y-0.5">
                                    <div className="flex items-center justify-between text-[8px] font-black opacity-80 leading-none">
                                      <span>{session.startTime}</span>
                                      <span>{session.durationMin}m</span>
                                    </div>
                                    <h5 className={`text-[11px] font-black ${session.textColor} leading-tight truncate`}>
                                      {session.title}
                                    </h5>
                                    {session.durationMin > 25 && (
                                      <p className="text-[9px] font-bold opacity-75 truncate leading-none">
                                        {session.className}
                                      </p>
                                    )}
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        );
                      })}

                    </div>

                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {activeTab === "scheduled" && (
            <motion.div key="scheduled-view" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.22 }}>
              <TeacherProgramScheduledSessions />
            </motion.div>
          )}

          {activeTab === "recorded" && (
            <motion.div key="recorded-view" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.22 }}>
              <TeacherProgramRecordedSessions />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
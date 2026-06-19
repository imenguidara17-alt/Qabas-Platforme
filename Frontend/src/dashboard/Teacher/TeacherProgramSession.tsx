"use client";

import * as React from "react";
import { useParams } from "react-router-dom";
import {
  Plus,
  Calendar,
  List,
  ChevronLeft,
  ChevronRight,
  Play,
  Share2,
  Paperclip,
  Video,
  Clock,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { ScheduleSessionModal, type ScheduleSessionData } from "./modals/ScheduleSessionModal";
import { UploadRecordingModal, type UploadRecordingData } from "./modals/UploadRecordingModal";

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
];

const SESSION_COLOR_CYCLE: string[] = [
  "bg-[#E2EEFC] text-[#3B82F6] border-[#BFDBFE]",
  "bg-[#EBF8F4] text-[#4BBD97] border-[#D1FAE5]",
  "bg-[#FDF8EC] text-[#EFC358] border-[#FEF3C7]",
  "bg-[#F3E8FF] text-[#A855F7] border-[#E9D5FF]",
  "bg-[#FDF3F0] text-[#F26649] border-[#FECACA]",
];

type SessionItem = {
  id: string;
  dayKey: string;
  title: string;
  group: string;
  duration: string;
  color: string;
};

const initialSessions: SessionItem[] = [
  { id: "s1",  dayKey: "MON", title: "10:00 AM", group: "Sprouts Group A",  duration: "30 min", color: "bg-[#E2EEFC] text-[#3B82F6] border-[#BFDBFE]" },
  { id: "s2",  dayKey: "MON", title: "04:00 PM", group: "Pioneers Group",   duration: "45 min", color: "bg-[#F3E8FF] text-[#A855F7] border-[#E9D5FF]" },
  { id: "s3",  dayKey: "TUE", title: "12:00 PM", group: "Sprouts Group B",  duration: "30 min", color: "bg-[#EBF8F4] text-[#4BBD97] border-[#D1FAE5]" },
  { id: "s4",  dayKey: "TUE", title: "03:00 PM", group: "Buds Group C",     duration: "20 min", color: "bg-[#FDF8EC] text-[#EFC358] border-[#FEF3C7]" },
  { id: "s5",  dayKey: "WED", title: "10:00 AM", group: "Sprouts Group A",  duration: "30 min", color: "bg-[#E2EEFC] text-[#3B82F6] border-[#BFDBFE]" },
  { id: "s6",  dayKey: "WED", title: "04:00 PM", group: "Pioneers Group",   duration: "45 min", color: "bg-[#F3E8FF] text-[#A855F7] border-[#E9D5FF]" },
  { id: "s7",  dayKey: "THU", title: "12:00 PM", group: "Sprouts Group B",  duration: "30 min", color: "bg-[#EBF8F4] text-[#4BBD97] border-[#D1FAE5]" },
  { id: "s8",  dayKey: "FRI", title: "11:00 AM", group: "Buds Group C",     duration: "20 min", color: "bg-[#FDF8EC] text-[#EFC358] border-[#FEF3C7]" },
  { id: "s9",  dayKey: "FRI", title: "04:00 PM", group: "Pioneers Group",   duration: "45 min", color: "bg-[#F3E8FF] text-[#A855F7] border-[#E9D5FF]" },
  { id: "s10", dayKey: "SAT", title: "09:00 AM", group: "Sprouts Group A",  duration: "30 min", color: "bg-[#E2EEFC] text-[#3B82F6] border-[#BFDBFE]" },
  { id: "s11", dayKey: "SAT", title: "11:00 AM", group: "Sprouts Group B",  duration: "30 min", color: "bg-[#EBF8F4] text-[#4BBD97] border-[#D1FAE5]" },
];

type RecordingItem = {
  id: number;
  title: string;
  groupName: string;
  date: string;
  duration: string;
  linkText: string;
  accentColor: string;
};

const RECORDING_COLOR_CYCLE: string[] = [
  "bg-[#4BBD97]",
  "bg-[#EFC358]",
  "bg-[#F26649]",
  "bg-[#10878B]",
  "bg-[#3B82F6]",
];

const initialRecordings: RecordingItem[] = [
  { id: 1, title: "Letters Alef Ba - Full Lesson",       groupName: "Sprouts Group A", date: "Apr 28, 2026", duration: "18 min", linkText: "Intro to Arabic Letters",      accentColor: "bg-[#4BBD97]" },
  { id: 2, title: "Colours Practice Session",             groupName: "Sprouts Group B", date: "Apr 29, 2026", duration: "22 min", linkText: "Colours in Arabic",             accentColor: "bg-[#EFC358]" },
  { id: 3, title: "Family Members Vocabulary Recap",      groupName: "Pioneers Group",  date: "Apr 30, 2026", duration: "26 min", linkText: "Family Members Vocabulary",     accentColor: "bg-[#F26649]" },
];

export const TeacherProgramSession = () => {
  const { programId: _programId } = useParams();
  const [viewMode, setViewMode] = React.useState<"calendar" | "list">("calendar");
  const [currentPivotDate, setCurrentPivotDate] = React.useState<Date>(new Date());
  const [sessions, setSessions] = React.useState<SessionItem[]>(initialSessions);
  const [recordings, setRecordings] = React.useState<RecordingItem[]>(initialRecordings);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = React.useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);

  const handleUploadRecording = (data: UploadRecordingData) => {
    const accentColor = RECORDING_COLOR_CYCLE[recordings.length % RECORDING_COLOR_CYCLE.length];
    const formatted = new Date(data.date).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
    setRecordings((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: data.title,
        groupName: data.groupName,
        date: formatted,
        duration: data.duration,
        linkText: data.linkText,
        accentColor,
      },
    ]);
  };

  const handleScheduleSession = (data: ScheduleSessionData) => {
    const color = SESSION_COLOR_CYCLE[sessions.length % SESSION_COLOR_CYCLE.length];
    setSessions((prev) => [
      ...prev,
      {
        id: `s${Date.now()}`,
        dayKey: data.dayKey,
        title: data.time,
        group: data.group,
        duration: data.duration,
        color,
      },
    ]);
  };

  const getWeekDays = (pivot: Date) => {
    const currentDayOfWeek = pivot.getDay();
    const distanceToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
    const monday = new Date(pivot);
    monday.setDate(pivot.getDate() + distanceToMonday);

    const dayLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    const today = new Date();

    return Array.from({ length: 7 }).map((_, index) => {
      const dateInstance = new Date(monday);
      dateInstance.setDate(monday.getDate() + index);
      return {
        id: dayLabels[index],
        name: dayLabels[index],
        date: dateInstance.getDate(),
        fullDateString: dateInstance.toDateString(),
        isToday: dateInstance.toDateString() === today.toDateString(),
        colIndex: index + 1,
      };
    });
  };

  const daysOfWeek = getWeekDays(currentPivotDate);

  const getWeekRangeLabel = () => {
    const firstDay = new Date(currentPivotDate);
    const currentDay = firstDay.getDay();
    const distance = currentDay === 0 ? -6 : 1 - currentDay;
    firstDay.setDate(firstDay.getDate() + distance);
    const lastDay = new Date(firstDay);
    lastDay.setDate(firstDay.getDate() + 6);
    const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
    return `Week of ${firstDay.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${lastDay.toLocaleDateString("en-US", opts)}`;
  };

  const handlePrevWeek = () => {
    const prev = new Date(currentPivotDate);
    prev.setDate(currentPivotDate.getDate() - 7);
    setCurrentPivotDate(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(currentPivotDate);
    next.setDate(currentPivotDate.getDate() + 7);
    setCurrentPivotDate(next);
  };

  const handleResetToToday = () => setCurrentPivotDate(new Date());

  return (
    <div className="space-y-12 font-['Nunito']">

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

      {/* LIVE SESSIONS */}
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-black text-[#065567]">Live Sessions</h2>
            <p className="text-sm font-semibold text-[#4A7D88]">{getWeekRangeLabel()}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="bg-slate-100/80 p-1 rounded-full flex items-center gap-1 border border-slate-200/50">
              <button
                onClick={() => setViewMode("calendar")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black transition-all ${
                  viewMode === "calendar" ? "bg-[#10878B] text-white shadow-sm" : "text-slate-500 hover:text-[#065567]"
                }`}
              >
                <Calendar size={14} />
                <span>Calendar</span>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black transition-all ${
                  viewMode === "list" ? "bg-[#10878B] text-white shadow-sm" : "text-slate-500 hover:text-[#065567]"
                }`}
              >
                <List size={14} />
                <span>List</span>
              </button>
            </div>

            <Button
              onClick={() => setIsScheduleModalOpen(true)}
              className="rounded-full bg-[#10878B] text-white hover:bg-[#0c6b6e] font-bold text-sm px-5 h-10 flex items-center gap-1.5 shadow-none transition-colors"
            >
              <Plus size={16} className="stroke-[2.5]" />
              <span>Schedule Session</span>
            </Button>
          </div>
        </div>

        {/* Week navigation */}
        <div className="flex items-center gap-2 bg-slate-50/50 p-3 rounded-2xl border border-slate-100 w-fit">
          <button
            onClick={handlePrevWeek}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft size={16} className="stroke-[2.5]" />
          </button>
          <span className="text-sm font-black text-[#065567] px-2 min-w-[180px] text-center">
            {currentPivotDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </span>
          <button
            onClick={handleNextWeek}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ChevronRight size={16} className="stroke-[2.5]" />
          </button>
          <button
            onClick={handleResetToToday}
            className="ml-2 text-xs font-bold bg-[#10878B]/10 text-[#10878B] px-3 py-1.5 rounded-full hover:bg-[#10878B]/20 transition-colors"
          >
            Today
          </button>
        </div>

        {/* Calendar view */}
        {viewMode === "calendar" ? (
          <div className="bg-white border border-slate-100 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.02)] overflow-x-auto">
            <div className="min-w-[850px]">

              {/* Day headers */}
              <div className="grid grid-cols-[90px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-slate-100 bg-slate-50/20">
                <div className="p-4 border-r border-slate-100" />
                {daysOfWeek.map((day) => (
                  <div key={day.id} className="p-3 text-center border-r border-slate-100 flex flex-col items-center justify-center gap-1">
                    <span className="text-[11px] font-black text-slate-400 tracking-wider uppercase">{day.name}</span>
                    <span className={`inline-flex items-center justify-center w-8 h-8 text-sm font-black rounded-full transition-all ${
                      day.isToday ? "bg-[#10878B] text-white shadow-sm" : "text-[#065567]"
                    }`}>
                      {day.date}
                    </span>
                  </div>
                ))}
              </div>

              {/* Time grid */}
              <div className="relative grid grid-cols-[90px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] grid-rows-[repeat(9,_70px)] bg-white divide-y divide-slate-100">
                {timeSlots.map((time, slotIdx) => (
                  <React.Fragment key={slotIdx}>
                    <div className="text-[11px] font-black text-slate-400 p-3 pr-4 text-right bg-slate-50/40 border-r border-slate-100 flex items-start justify-end pt-3 select-none">
                      {time}
                    </div>
                    {[...Array(7)].map((_, dayIdx) => (
                      <div key={dayIdx} className="border-r border-slate-100/60 last:border-r-0" />
                    ))}
                  </React.Fragment>
                ))}

                {/* Session blocks */}
                <div className="absolute inset-0 left-[90px] grid grid-cols-7 grid-rows-[repeat(9,_70px)] pointer-events-none p-1.5 gap-2">
                  {sessions.map((session) => {
                    const targetDay = daysOfWeek.find((d) => d.id === session.dayKey);
                    if (!targetDay) return null;
                    const slotIndex = timeSlots.indexOf(session.title);
                    const rowStart = slotIndex !== -1 ? slotIndex + 1 : 1;
                    return (
                      <div
                        key={session.id}
                        className={`rounded-xl border p-2 flex flex-col justify-between shadow-sm pointer-events-auto transition-all hover:scale-[1.02] hover:shadow-md cursor-pointer ${session.color}`}
                        style={{ gridColumnStart: targetDay.colIndex, gridRowStart: rowStart }}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9px] font-black tracking-tight opacity-95">{session.title}</span>
                          <span className="text-[8px] font-bold opacity-70 bg-white/30 px-1 rounded-sm whitespace-nowrap">{session.duration}</span>
                        </div>
                        <div className="text-[11px] font-black leading-tight truncate mt-1">
                          {session.group}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        ) : (
          /* List view */
          <div className="space-y-3 bg-white p-6 border border-slate-100 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.02)]">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Weekly Sessions List</h3>
            {sessions.map((session) => {
              const currentDay = daysOfWeek.find((d) => d.id === session.dayKey);
              return (
                <div key={session.id} className="flex items-center justify-between p-3.5 border border-slate-100 rounded-2xl hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 text-[#065567] font-black text-xs rounded-xl flex flex-col items-center justify-center leading-none">
                      <span>{currentDay?.name}</span>
                      <span className="text-lg mt-0.5">{currentDay?.date}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#065567]">{session.group}</h4>
                      <p className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mt-0.5">
                        <Clock size={12} />
                        {session.title} &bull; {session.duration}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-full border-slate-200 text-xs font-bold text-[#065567] h-8">
                    Manage
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* RECORDINGS */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[22px] font-black text-[#065567]">Recordings</h2>
            <p className="text-sm font-semibold text-[#4A7D88]">Access past class video replays</p>
          </div>
          <Button
            onClick={() => setIsUploadModalOpen(true)}
            className="rounded-full bg-[#10878B] text-white hover:bg-[#0c6b6e] font-bold text-sm px-5 h-10 flex items-center gap-1.5 shadow-none transition-colors"
          >
            <Plus size={16} className="stroke-[2.5]" />
            <span>Upload Record</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recordings.map((rec) => (
            <div key={rec.id} className="relative bg-white rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.04)] border border-slate-100/50 flex flex-col overflow-hidden min-h-[350px]">
              <div className={`absolute left-0 top-0 bottom-0 w-[14px] ${rec.accentColor} z-20 pointer-events-none`} />

              <div className="relative w-full h-48 bg-[#1A244D] flex items-center justify-center pl-[14px]">
                <div className="absolute top-4 left-7 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md text-white text-[10px] font-black tracking-wider flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span>REC</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-0.5 rounded-md text-white text-[11px] font-bold">
                  {rec.duration}
                </div>
                <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-all transform hover:scale-110 shadow-lg">
                  <Play size={20} className="fill-white translate-x-[1px]" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between pl-7">
                <div className="space-y-1">
                  <h4 className="text-[15px] font-black text-[#065567] tracking-tight leading-snug line-clamp-1">{rec.title}</h4>
                  <p className="text-[12px] font-bold text-slate-400">{rec.groupName}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-bold pt-3">
                  <span className="text-slate-400">{rec.date}</span>
                  {rec.linkText && (
                    <a href="#link" className="text-blue-600 hover:underline flex items-center gap-1">
                      <Paperclip size={12} />
                      <span>{rec.linkText}</span>
                    </a>
                  )}
                </div>
                <div className="w-full h-[1px] bg-slate-100/80 my-3" />
                <div className="flex items-center gap-2 w-full">
                  <Button variant="outline" className="flex-1 h-8 rounded-full border-slate-200 text-slate-600 font-bold text-[11px] px-2 shadow-none">
                    <Video size={12} className="mr-1" />Play
                  </Button>
                  <Button variant="outline" className="flex-1 h-8 rounded-full border-slate-200 text-slate-600 font-bold text-[11px] px-2 shadow-none">
                    <Share2 size={12} className="mr-1" />Share
                  </Button>
                  <Button className="flex-1 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px] px-2 shadow-none border-none">
                    <Paperclip size={12} className="mr-1" />Attach
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="border-2 border-dashed border-slate-200/80 rounded-[32px] bg-[#F8FAFA]/40 hover:border-[#10878B]/40 hover:bg-[#10878B]/[0.03] transition-all duration-200 flex flex-col items-center justify-center p-6 min-h-[350px] group gap-2.5"
          >
            <div className="w-9 h-9 rounded-full bg-slate-200/60 group-hover:bg-white flex items-center justify-center text-slate-500 group-hover:text-[#10878B] shadow-sm">
              <Plus size={18} className="stroke-[2.5]" />
            </div>
            <span className="text-[14px] font-black text-slate-500 group-hover:text-[#065567]">
              Upload New Recording
            </span>
          </button>
        </div>
      </div>

    </div>
  );
};
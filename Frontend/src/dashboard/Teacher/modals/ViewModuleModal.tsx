import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Video, FileText, CheckCircle2, PlayCircle, Lock, BookOpen, Clock, Pencil, Trash2 } from "lucide-react";

export interface ModuleItem {
  id: number;
  title: string;
  moduleNumber: number;
  status: string;
  currentLessons: number;
  totalLessons: number;
  durationWeeks: number;
  accentColor: string;
  progressColor: string;
}

interface ViewModuleModalProps {
  module: ModuleItem | null;
  onClose: () => void;
  lessons: LessonData[];
  onEditLesson?: (lesson: LessonData, index: number) => void;
  onDeleteLesson?: (lesson: LessonData, index: number) => void;
}

export interface LessonData {
  id: number;
  title: string;
  type: "video" | "document";
  status: "Published" | "Draft";
}

export const LESSON_TITLES = [
  "Introduction & Overview",
  "Core Concepts Explained",
  "Guided Practice",
  "Deep Dive — Part 1",
  "Deep Dive — Part 2",
  "Interactive Activity",
  "Review & Reinforcement",
  "Advanced Applications",
  "Real-world Examples",
  "Final Challenge & Assessment",
];

export const LESSON_TYPES: ("video" | "document")[] = [
  "video", "video", "document", "video", "document",
  "video", "document", "video", "document", "video",
];

const ACTIVITIES = [
  { icon: "📝", label: "Quiz",        desc: "10-question comprehension check",  bg: "bg-[#EBF8F4]", text: "text-[#4BBD97]" },
  { icon: "📋", label: "Worksheet",   desc: "Printable practice sheet",         bg: "bg-[#FDF8EC]", text: "text-[#D4A017]" },
  { icon: "🎯", label: "Mini Project", desc: "Creative hands-on activity",      bg: "bg-[#FDF3F0]", text: "text-[#F26649]" },
];

export const ViewModuleModal: React.FC<ViewModuleModalProps> = ({ module, onClose, lessons, onEditLesson, onDeleteLesson }) => {
  return createPortal(
    <AnimatePresence>
      {module && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="w-full max-w-[620px] bg-white rounded-[24px] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Module Header ── */}
            <div className="relative px-8 pt-8 pb-6 bg-[#F7FBFC] shrink-0">
              {/* Accent stripe */}
              <div className={`absolute left-0 top-0 bottom-0 w-[12px] ${module.accentColor} rounded-l-[24px]`} />

              <div className="pl-3 flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <span className="font-['Nunito'] text-[11px] font-[800] uppercase tracking-wider text-[#10878B]">
                    Module {module.moduleNumber}
                  </span>
                  <h2 className="font-['Nunito'] text-[20px] font-[800] text-[#065567] mt-0.5 leading-tight">
                    {module.title}
                  </h2>

                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-['Nunito'] text-[11px] font-[800] ${
                      module.status === "Published" ? "bg-[#DBF2EA] text-[#4BBD97]" : "bg-slate-100 text-[#4A6E75]"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${module.status === "Published" ? "bg-[#4BBD97]" : "bg-slate-400"}`} />
                      {module.status}
                    </span>
                    <span className="flex items-center gap-1 font-['Nunito'] text-[12px] font-[600] text-[#4A7D88]">
                      <BookOpen size={13} /> {module.totalLessons} Lessons
                    </span>
                    <span className="flex items-center gap-1 font-['Nunito'] text-[12px] font-[600] text-[#4A7D88]">
                      <Clock size={13} /> {module.durationWeeks} Weeks
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between font-['Nunito'] text-[11px] font-[700] text-[#4A7D88]">
                      <span>Progress</span>
                      <span className="text-[#065567]">{module.currentLessons}/{module.totalLessons} completed</span>
                    </div>
                    <div className="h-2 bg-[#4A6E75]/15 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${module.progressColor}`}
                        style={{ width: `${(module.currentLessons / module.totalLessons) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Close */}
                <button
                  onClick={onClose}
                  className="shrink-0 h-9 w-9 flex items-center justify-center bg-white rounded-full border border-slate-100 text-[#065567] hover:bg-[#CFE7E8] transition-colors shadow-sm"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* ── Scrollable body ── */}
            <div className="overflow-y-auto flex-1 px-8 py-6 space-y-6">

              {/* Lessons */}
              <div>
                <h3 className="font-['Nunito'] text-[12px] font-[800] uppercase tracking-wider text-[#4A7D88] mb-3">
                  Lessons
                </h3>
                <div className="space-y-2">
                  {lessons.map((lesson, i) => {
                    const completed  = i < module.currentLessons;
                    const inProgress = i === module.currentLessons;
                    const locked     = i > module.currentLessons;

                    return (
                      <div
                        key={lesson.id}
                        className={`group flex items-center gap-3 px-4 py-3 rounded-[14px] ${
                          completed ? "bg-[#F0FBF7]" : inProgress ? "bg-[#EEF7F8]" : "bg-slate-50"
                        }`}
                      >
                        {/* Status icon */}
                        <div className="shrink-0 w-5 flex justify-center">
                          {completed  && <CheckCircle2 size={18} className="text-[#4BBD97]" strokeWidth={2.5} />}
                          {inProgress && <PlayCircle   size={18} className="text-[#10878B]" strokeWidth={2.5} />}
                          {locked     && <Lock         size={15} className="text-slate-300" strokeWidth={2}   />}
                        </div>

                        {/* Number */}
                        <span className={`font-['Nunito'] text-[11px] font-[800] w-4 shrink-0 ${locked ? "text-slate-300" : "text-[#4A7D88]"}`}>
                          {i + 1}
                        </span>

                        {/* Title */}
                        <span className={`flex-1 font-['Nunito'] text-[13px] font-[600] truncate ${locked ? "text-slate-400" : "text-[#065567]"}`}>
                          {lesson.title}
                        </span>

                        {/* Type badge */}
                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full border font-['Nunito'] text-[10px] font-[700] ${
                          locked ? "bg-slate-50 border-slate-100 text-slate-300" : "bg-white border-slate-100 text-[#4A7D88]"
                        }`}>
                          {lesson.type === "video"
                            ? <Video    size={10} className={locked ? "text-slate-300" : "text-[#10878B]"} />
                            : <FileText size={10} className={locked ? "text-slate-300" : "text-[#10878B]"} />
                          }
                          {lesson.type === "video" ? "Video" : "Doc"}
                        </span>

                        {/* Status label */}
                        <span className={`font-['Nunito'] text-[10px] font-[800] w-14 text-right ${
                          completed ? "text-[#4BBD97]" : inProgress ? "text-[#10878B]" : "text-slate-300"
                        }`}>
                          {completed ? "Done" : inProgress ? "Current" : "Locked"}
                        </span>

                        {/* Edit / Delete actions */}
                        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          {onEditLesson && (
                            <button
                              onClick={() => onEditLesson(lesson, i)}
                              title="Edit lesson"
                              className="p-1.5 rounded-full hover:bg-[#10878B]/10 text-[#4A7D88] hover:text-[#10878B] transition-colors"
                            >
                              <Pencil size={12} strokeWidth={2.5} />
                            </button>
                          )}
                          {onDeleteLesson && (
                            <button
                              onClick={() => onDeleteLesson(lesson, i)}
                              title="Delete lesson"
                              className="p-1.5 rounded-full hover:bg-[#F26649]/10 text-[#4A7D88] hover:text-[#F26649] transition-colors"
                            >
                              <Trash2 size={12} strokeWidth={2.5} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Activities */}
              <div>
                <h3 className="font-['Nunito'] text-[12px] font-[800] uppercase tracking-wider text-[#4A7D88] mb-3">
                  Activities
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {ACTIVITIES.map((act) => (
                    <div key={act.label} className={`${act.bg} rounded-[16px] p-4 flex flex-col items-center text-center gap-1.5`}>
                      <span className="text-2xl">{act.icon}</span>
                      <span className={`font-['Nunito'] text-[13px] font-[800] ${act.text}`}>{act.label}</span>
                      <span className="font-['Nunito'] text-[10px] font-[500] text-slate-500 leading-tight">{act.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── Footer ── */}
            <div className="px-8 py-5 border-t border-slate-100 shrink-0">
              <button
                onClick={onClose}
                className="w-full h-[44px] rounded-full font-['Nunito'] font-[700] text-[14px] text-[#065567] border-2 border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

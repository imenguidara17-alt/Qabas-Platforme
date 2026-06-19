import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, CalendarDays, Pencil } from "lucide-react";

export interface ClassStudentData {
  id: number;
  name: string;
  age: number;
  initials: string;
  bg: string;
  progress: number;
}

interface ViewClassModalProps {
  cls: {
    groupName: string;
    ageGroup: string;
    progress: number;
    nextSession: string;
    accentColor: string;
    progressColor: string;
    students: ClassStudentData[];
  } | null;
  onClose: () => void;
  onEdit: () => void;
}

export const ViewClassModal: React.FC<ViewClassModalProps> = ({ cls, onClose, onEdit }) => {
  return createPortal(
    <AnimatePresence>
      {cls && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="w-full max-w-[580px] bg-white rounded-[24px] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="relative px-8 pt-8 pb-6 bg-[#F7FBFC] shrink-0">
              <div className={`absolute left-0 top-0 bottom-0 w-[12px] ${cls.accentColor} rounded-l-[24px]`} />

              <div className="pl-3 flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <span className="font-['Nunito'] text-[11px] font-[800] uppercase tracking-wider text-[#10878B]">
                    Class Overview
                  </span>
                  <h2 className="font-['Nunito'] text-[20px] font-[800] text-[#065567] mt-0.5 leading-tight">
                    {cls.groupName}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F2F4] font-['Nunito'] text-[11px] font-[800] text-[#10878B]">
                      {cls.ageGroup}
                    </span>
                    <span className="flex items-center gap-1 font-['Nunito'] text-[12px] font-[600] text-[#4A7D88]">
                      <Users size={13} /> {cls.students.length} Students
                    </span>
                    <span className="flex items-center gap-1 font-['Nunito'] text-[12px] font-[600] text-[#4A7D88]">
                      <CalendarDays size={13} /> {cls.nextSession}
                    </span>
                  </div>

                  {/* Overall progress */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between font-['Nunito'] text-[11px] font-[700] text-[#4A7D88]">
                      <span>Overall Progress</span>
                      <span className="text-[#065567]">{cls.progress}%</span>
                    </div>
                    <div className="h-2 bg-[#4A6E75]/15 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${cls.progressColor}`}
                        style={{ width: `${cls.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="shrink-0 h-9 w-9 flex items-center justify-center bg-white rounded-full border border-slate-100 text-[#065567] hover:bg-[#CFE7E8] transition-colors shadow-sm"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* ── Student list ── */}
            <div className="overflow-y-auto flex-1 px-8 py-6">
              <h3 className="font-['Nunito'] text-[12px] font-[800] uppercase tracking-wider text-[#4A7D88] mb-3">
                Students
              </h3>

              {cls.students.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
                  <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center">
                    <Users size={20} className="text-slate-400" />
                  </div>
                  <p className="font-['Nunito'] text-[13px] font-[600] text-slate-400">
                    No students in this class yet.
                  </p>
                  <button
                    onClick={() => { onClose(); onEdit(); }}
                    className="font-['Nunito'] text-[12px] font-[700] text-[#10878B] hover:underline"
                  >
                    Add students →
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {cls.students.map((student, idx) => (
                    <div
                      key={student.id}
                      className="flex items-center gap-3 px-4 py-3 rounded-[14px] bg-slate-50 hover:bg-[#F0FBF7] transition-colors"
                    >
                      {/* Avatar */}
                      <div className={`${student.bg} h-9 w-9 rounded-full flex items-center justify-center shrink-0`}>
                        <span className="font-['Nunito'] text-[11px] font-[800] text-white">
                          {student.initials}
                        </span>
                      </div>

                      {/* Name, age, progress */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-['Nunito'] text-[13px] font-[700] text-[#065567] truncate">
                            {student.name}
                          </span>
                          <span className="font-['Nunito'] text-[10px] font-[800] text-[#4A7D88] shrink-0 ml-2">
                            Age {student.age}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-[6px] bg-[#4A6E75]/15 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full rounded-full ${cls.progressColor}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${student.progress}%` }}
                              transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.05 }}
                            />
                          </div>
                          <span className="font-['Nunito'] text-[10px] font-[800] text-[#065567] w-8 text-right shrink-0">
                            {student.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── Footer ── */}
            <div className="px-8 py-5 border-t border-slate-100 shrink-0 flex gap-3">
              <button
                onClick={() => { onClose(); onEdit(); }}
                className="flex-1 h-[44px] rounded-full font-['Nunito'] font-[700] text-[14px] text-[#10878B] border-2 border-[#10878B]/30 hover:bg-[#10878B]/5 transition-colors flex items-center justify-center gap-2"
              >
                <Pencil size={14} strokeWidth={2.5} />
                Edit Class
              </button>
              <button
                onClick={onClose}
                className="flex-1 h-[44px] rounded-full font-['Nunito'] font-[700] text-[14px] text-[#065567] border-2 border-slate-200 hover:bg-slate-50 transition-colors"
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

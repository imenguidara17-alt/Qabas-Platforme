import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Check } from "lucide-react";

export interface CreateClassData {
  groupName: string;
  ageGroup: string;
  selectedStudentIds: number[];
}

export const STUDENTS = [
  { id: 1, name: "Aisha Mohamed",  age: 4, initials: "AM", bg: "bg-[#6BB4C1]" },
  { id: 2, name: "Omar Khalid",    age: 5, initials: "OK", bg: "bg-[#4BBD97]" },
  { id: 3, name: "Sarra Ahmed",    age: 5, initials: "SA", bg: "bg-[#A8D5DC]" },
  { id: 4, name: "Youssef Ali",    age: 5, initials: "YA", bg: "bg-[#A8D5DC]" },
  { id: 5, name: "Hamza Ibrahim",  age: 5, initials: "HI", bg: "bg-[#A8D5DC]" },
  { id: 6, name: "Fatima Nour",    age: 4, initials: "FN", bg: "bg-[#EFC358]" },
  { id: 7, name: "Bilal Karimi",   age: 5, initials: "BK", bg: "bg-[#F26649]" },
];

const AGE_GROUPS = ["Ages 3 - 5", "Ages 6 - 9", "Ages 10 - 12"];

const blank: CreateClassData = { groupName: "", ageGroup: "Ages 3 - 5", selectedStudentIds: [] };

interface CreateClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateClassData) => void;
  initialData?: CreateClassData;
  mode?: "create" | "edit";
}

export const CreateClassModal: React.FC<CreateClassModalProps> = ({ isOpen, onClose, onSave, initialData, mode = "create" }) => {
  const [form, setForm] = useState<CreateClassData>(blank);
  const [errors, setErrors] = useState<{ groupName?: string }>({});

  useEffect(() => {
    if (isOpen) { setForm(initialData ?? blank); setErrors({}); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const toggleStudent = (id: number) => {
    setForm(f => ({
      ...f,
      selectedStudentIds: f.selectedStudentIds.includes(id)
        ? f.selectedStudentIds.filter(s => s !== id)
        : [...f.selectedStudentIds, id],
    }));
  };

  const handleSave = () => {
    if (!form.groupName.trim()) {
      setErrors({ groupName: "Class name is required." });
      return;
    }
    onSave(form);
    onClose();
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="w-full max-w-[520px] bg-white rounded-[24px] shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="flex justify-between items-start px-8 pt-8 pb-5 shrink-0">
              <div>
                <h2 className="font-['Nunito'] text-[20px] font-[800] text-[#065567]">
                  {mode === "edit" ? "Edit Class" : "Create New Class"}
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[500] text-[#4A6E75] mt-0.5">
                  {mode === "edit" ? "Update the class name, age group and students" : "Create a new content module for this programme"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-0.5 p-1.5 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* ── Body ── */}
            <div className="px-8 space-y-5 overflow-y-auto flex-1">

              {/* Module Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Module Name
                </label>
                <input
                  value={form.groupName}
                  onChange={(e) => { setForm(f => ({ ...f, groupName: e.target.value })); setErrors({}); }}
                  placeholder="e.g Group B"
                  className="w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
                />
                {errors.groupName && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.groupName}</p>
                )}
              </div>

              {/* Age Group */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Age Group
                </label>
                <div className="relative">
                  <select
                    value={form.ageGroup}
                    onChange={(e) => setForm(f => ({ ...f, ageGroup: e.target.value }))}
                    className="w-full appearance-none h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer"
                  >
                    {AGE_GROUPS.map(ag => (
                      <option key={ag} value={ag}>{ag}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Select Students */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                    Select Students
                  </label>
                  <span className="font-['Nunito'] text-[12px] font-[700] text-[#10878B]">
                    ({form.selectedStudentIds.length} selected)
                  </span>
                </div>

                <div className="border border-slate-200 rounded-[16px] overflow-hidden">
                  <div className="max-h-[220px] overflow-y-auto">
                    {STUDENTS.map((student, idx) => {
                      const selected = form.selectedStudentIds.includes(student.id);
                      return (
                        <label
                          key={student.id}
                          className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors select-none ${
                            selected ? "bg-[#F0FBF7]" : "hover:bg-slate-50"
                          } ${idx < STUDENTS.length - 1 ? "border-b border-slate-100" : ""}`}
                        >
                          {/* Custom checkbox */}
                          <div
                            onClick={() => toggleStudent(student.id)}
                            className={`shrink-0 flex items-center justify-center rounded transition-colors cursor-pointer`}
                            style={{ width: 18, height: 18, border: selected ? "2px solid #10878B" : "2px solid #CBD5E1", background: selected ? "#10878B" : "#fff" }}
                          >
                            {selected && <Check size={11} strokeWidth={3.5} className="text-white" />}
                          </div>

                          {/* Avatar */}
                          <div className={`${student.bg} h-8 w-8 rounded-full flex items-center justify-center shrink-0`}>
                            <span className="font-['Nunito'] text-[11px] font-[800] text-white">{student.initials}</span>
                          </div>

                          {/* Name */}
                          <span className="flex-1 font-['Nunito'] text-[13px] font-[600] text-[#065567]">
                            {student.name}
                          </span>

                          {/* Age */}
                          <span className="font-['Nunito'] text-[12px] font-[600] text-[#4A7D88] shrink-0">
                            Age {student.age}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* ── Footer ── */}
            <div className="flex gap-3 px-8 pt-5 pb-8 shrink-0">
              <button
                onClick={onClose}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-[#065567] border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-white bg-[#10878B] hover:bg-[#0d6d70] active:scale-[0.98] transition-all"
              >
                {mode === "edit" ? "Save Changes" : "Create Class"}
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

// ── Mock data ────────────────────────────────────────────────────────────────

const MODULES = [
  {
    id: "m1",
    name: "Arabic Alphabet Foundations",
    lessons: [
      "Introduction To Arabic Letter",
      "Letters Alef & Ba",
      "Letters Ta & Tha",
      "Connecting Letters",
      "Short Vowels (Harakat)",
    ],
  },
  {
    id: "m2",
    name: "Quranic Recitation Basics",
    lessons: [
      "Surah Al-Fatiha",
      "Surah Al-Ikhlas",
      "Tajweed Rules: Noon Sakin",
      "Tajweed Rules: Mim Sakin",
      "Practice & Review",
    ],
  },
  {
    id: "m3",
    name: "Islamic Studies Level 1",
    lessons: [
      "Pillars of Islam",
      "Pillars of Faith",
      "The Five Prayers",
      "Introduction to Seerah",
      "Stories of the Prophets",
    ],
  },
];

// ── Types ────────────────────────────────────────────────────────────────────

export interface AssignLessonData {
  moduleId: string;
  lesson: string;
  className: string;
  dueDate: string;
}

interface AssignLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (data: AssignLessonData) => void;
  classes: { id: number; groupName: string }[];
  defaultClassName?: string;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  disabled?: boolean;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`w-full appearance-none h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 pr-10 font-['Nunito'] text-[14px] font-[500] outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${value ? "text-[#065567]" : "text-slate-400"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
    </div>
  </div>
);

// ── Modal ────────────────────────────────────────────────────────────────────

const blank = (): AssignLessonData => ({
  moduleId: "",
  lesson: "",
  className: "",
  dueDate: "",
});

export const AssignLessonModal: React.FC<AssignLessonModalProps> = ({
  isOpen,
  onClose,
  onAssign,
  classes,
  defaultClassName = "",
}) => {
  const [form, setForm] = useState<AssignLessonData>(blank());
  const [errors, setErrors] = useState<Partial<Record<keyof AssignLessonData, string>>>({});

  useEffect(() => {
    if (isOpen) {
      setForm({ ...blank(), className: defaultClassName });
      setErrors({});
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const selectedModule = MODULES.find((m) => m.id === form.moduleId) ?? null;

  const set = <K extends keyof AssignLessonData>(key: K, value: AssignLessonData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.moduleId) e.moduleId = "Please select a module.";
    if (!form.lesson)   e.lesson   = "Please select a lesson.";
    if (!form.className) e.className = "Please assign a class.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAssign = () => {
    if (!validate()) return;
    onAssign(form);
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
            className="w-full max-w-[480px] bg-white rounded-[24px] shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="flex justify-between items-start px-8 pt-8 pb-5 shrink-0">
              <div>
                <h2 className="font-['Nunito'] text-[20px] font-[800] text-[#065567]">
                  Assign Lesson
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[500] text-[#4A6E75] mt-0.5">
                  Assign a lesson to a class with an optional due date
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
            <div className="px-8 pb-2 space-y-5 overflow-y-auto flex-1">

              {/* Select Module */}
              <SelectField
                label="Select Module"
                value={form.moduleId}
                onChange={(v) => {
                  set("moduleId", v);
                  set("lesson", "");
                  setErrors((e) => ({ ...e, moduleId: undefined, lesson: undefined }));
                }}
                placeholder="e.g Arabic Alphabet Foundations"
                options={MODULES.map((m) => ({ value: m.id, label: m.name }))}
              />
              {errors.moduleId && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">
                  {errors.moduleId}
                </p>
              )}

              {/* Select Lesson */}
              <SelectField
                label="Select Lesson"
                value={form.lesson}
                onChange={(v) => {
                  set("lesson", v);
                  setErrors((e) => ({ ...e, lesson: undefined }));
                }}
                placeholder="Introduction To Arabic Letter"
                disabled={!selectedModule}
                options={(selectedModule?.lessons ?? []).map((l) => ({ value: l, label: l }))}
              />
              {errors.lesson && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">
                  {errors.lesson}
                </p>
              )}

              {/* Assign to Class */}
              <SelectField
                label="Assign to Class"
                value={form.className}
                onChange={(v) => {
                  set("className", v);
                  setErrors((e) => ({ ...e, className: undefined }));
                }}
                placeholder="Select a class"
                options={classes.map((c) => ({
                  value: c.groupName,
                  label: c.groupName.charAt(0) + c.groupName.slice(1).toLowerCase(),
                }))}
              />
              {errors.className && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">
                  {errors.className}
                </p>
              )}

              {/* Due Date */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Due Date
                  <span className="font-[500] text-[#4A6E75] ml-1">(optional)</span>
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => set("dueDate", e.target.value)}
                  className={`w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow ${
                    form.dueDate ? "text-[#065567]" : "text-slate-400"
                  }`}
                />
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
                onClick={handleAssign}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-white bg-[#10878B] hover:bg-[#0d6d70] active:scale-[0.98] transition-all"
              >
                Assign Lesson
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
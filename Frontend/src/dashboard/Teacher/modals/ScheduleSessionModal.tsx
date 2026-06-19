import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────

export interface ScheduleSessionData {
  title: string;
  group: string;
  dayKey: string;
  time: string;
  duration: string;
  meetingLink: string;
}

interface ScheduleSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (data: ScheduleSessionData) => void;
}

// ── Constants ────────────────────────────────────────────────────────────────

const GROUPS = ["Sprouts Group A", "Sprouts Group B", "Buds Group C", "Pioneers Group"];

const DAYS = [
  { value: "MON", label: "Monday" },
  { value: "TUE", label: "Tuesday" },
  { value: "WED", label: "Wednesday" },
  { value: "THU", label: "Thursday" },
  { value: "FRI", label: "Friday" },
  { value: "SAT", label: "Saturday" },
  { value: "SUN", label: "Sunday" },
];

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
];

const DURATIONS = ["20 min", "30 min", "45 min", "60 min"];

// ── Helpers ──────────────────────────────────────────────────────────────────

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">{label}</label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 pr-10 font-['Nunito'] text-[14px] font-[500] outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer ${
          value ? "text-[#065567]" : "text-slate-400"
        }`}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
    </div>
  </div>
);

// ── Blank form ───────────────────────────────────────────────────────────────

const blank = (): ScheduleSessionData => ({
  title: "",
  group: "",
  dayKey: "",
  time: "",
  duration: "",
  meetingLink: "",
});

// ── Modal ────────────────────────────────────────────────────────────────────

export const ScheduleSessionModal: React.FC<ScheduleSessionModalProps> = ({
  isOpen,
  onClose,
  onSchedule,
}) => {
  const [form, setForm] = useState<ScheduleSessionData>(blank());
  const [errors, setErrors] = useState<Partial<Record<keyof ScheduleSessionData, string>>>({});

  useEffect(() => {
    if (isOpen) { setForm(blank()); setErrors({}); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const set = <K extends keyof ScheduleSessionData>(key: K, value: ScheduleSessionData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.title.trim()) e.title = "Session title is required.";
    if (!form.group)        e.group = "Please select a class.";
    if (!form.dayKey)       e.dayKey = "Please select a day.";
    if (!form.time)         e.time = "Please select a time.";
    if (!form.duration)     e.duration = "Please select a duration.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSchedule = () => {
    if (!validate()) return;
    onSchedule(form);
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
                  Schedule Session
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[500] text-[#4A6E75] mt-0.5">
                  Set the time, class and details for the live session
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

              {/* Session Title */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Session Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => { set("title", e.target.value); setErrors((err) => ({ ...err, title: undefined })); }}
                  placeholder="e.g. Arabic Alphabet — Letters Alef & Ba"
                  className="w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
                />
                {errors.title && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.title}</p>
                )}
              </div>

              {/* Class / Group */}
              <SelectField
                label="Class / Group"
                value={form.group}
                onChange={(v) => { set("group", v); setErrors((err) => ({ ...err, group: undefined })); }}
                placeholder="Select a class"
                options={GROUPS.map((g) => ({ value: g, label: g }))}
              />
              {errors.group && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.group}</p>
              )}

              {/* Day + Time — side by side */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <SelectField
                    label="Day"
                    value={form.dayKey}
                    onChange={(v) => { set("dayKey", v); setErrors((err) => ({ ...err, dayKey: undefined })); }}
                    placeholder="Select day"
                    options={DAYS}
                  />
                  {errors.dayKey && (
                    <p className="mt-1 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.dayKey}</p>
                  )}
                </div>
                <div>
                  <SelectField
                    label="Time"
                    value={form.time}
                    onChange={(v) => { set("time", v); setErrors((err) => ({ ...err, time: undefined })); }}
                    placeholder="Select time"
                    options={TIME_SLOTS.map((t) => ({ value: t, label: t }))}
                  />
                  {errors.time && (
                    <p className="mt-1 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.time}</p>
                  )}
                </div>
              </div>

              {/* Duration */}
              <SelectField
                label="Duration"
                value={form.duration}
                onChange={(v) => { set("duration", v); setErrors((err) => ({ ...err, duration: undefined })); }}
                placeholder="Select duration"
                options={DURATIONS.map((d) => ({ value: d, label: d }))}
              />
              {errors.duration && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.duration}</p>
              )}

              {/* Meeting Link (optional) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Meeting Link
                  <span className="font-[500] text-[#4A6E75] ml-1">(optional)</span>
                </label>
                <input
                  value={form.meetingLink}
                  onChange={(e) => set("meetingLink", e.target.value)}
                  placeholder="https://zoom.us/j/..."
                  className="w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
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
                onClick={handleSchedule}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-white bg-[#10878B] hover:bg-[#0d6d70] active:scale-[0.98] transition-all"
              >
                Schedule Session
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
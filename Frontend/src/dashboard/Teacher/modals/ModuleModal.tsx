import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

export interface NewModuleData {
  title: string;
  description: string;
  program: string;
  status: "Published" | "Draft";
}

interface ModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: NewModuleData) => void;
  initialData?: Partial<NewModuleData>;
}

const blank: NewModuleData = { title: "", description: "", program: "", status: "Draft" };

export const ModuleModal: React.FC<ModuleModalProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const isEdit = Boolean(initialData);
  const [form, setForm] = useState<NewModuleData>(blank);
  const [errors, setErrors] = useState<{ title?: string }>({});

  useEffect(() => {
    if (isOpen) { setForm(initialData ? { ...blank, ...initialData } : blank); setErrors({}); }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const set = <K extends keyof NewModuleData>(key: K, val: NewModuleData[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setErrors({ title: "Module name is required." });
      return;
    }
    onSubmit(form);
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
            className="w-full max-w-[520px] bg-white rounded-[24px] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="flex justify-between items-start px-8 pt-8 pb-6">
              <div>
                <h2 className="font-['Nunito'] text-[22px] font-[800] text-[#065567]">
                  {isEdit ? "Edit Module" : "Add New Module"}
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[400] text-[#4A6E75] mt-0.5">
                  {isEdit ? "Update the module details below" : "Create a new content module for this programme"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-0.5 h-9 w-9 flex items-center justify-center bg-[#CFE7E8] rounded-full text-[#065567] hover:bg-[#b5d5d6] transition-colors shrink-0"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            {/* ── Form ── */}
            <div className="px-8 space-y-5">

              {/* Module Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[14px] font-[700] text-[#065567]">
                  Module Name
                </label>
                <input
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="e.g Arabic Alphabet Foundations"
                  className="w-full h-[48px] bg-[#F2F2F2] rounded-full px-5 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
                />
                {errors.title && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.title}</p>
                )}
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[14px] font-[700] text-[#065567]">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="A brief overview of what this module covers"
                  rows={4}
                  className="w-full bg-[#F2F2F2] rounded-[20px] px-5 py-3 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 resize-none transition-shadow"
                />
              </div>

              {/* Program Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[14px] font-[700] text-[#065567]">
                  Program Name
                </label>
                <div className="relative">
                  <select
                    value={form.program}
                    onChange={(e) => set("program", e.target.value)}
                    className="w-full appearance-none bg-[#F2F2F2] rounded-full px-5 h-[48px] font-['Nunito'] text-[14px] font-[500] text-slate-600 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer"
                  >
                    <option value="">Baraem Qabas</option>
                    <option value="rowad">Rowad Qabas</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[14px] font-[700] text-[#065567]">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={form.status}
                    onChange={(e) => set("status", e.target.value as "Published" | "Draft")}
                    className="w-full appearance-none bg-[#F2F2F2] rounded-full px-5 h-[48px] font-['Nunito'] text-[14px] font-[500] text-slate-600 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                </div>
              </div>

            </div>

            {/* ── Footer ── */}
            <div className="flex gap-3 px-8 pt-6 pb-8">
              <button
                onClick={onClose}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-[#065567] border-2 border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-white bg-[#10878B] hover:bg-[#0d6d70] active:scale-[0.98] transition-all"
              >
                {isEdit ? "Save Changes" : "Create Module"}
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

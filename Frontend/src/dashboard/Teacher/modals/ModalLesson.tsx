import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Video, FileText, UploadCloud } from "lucide-react";

export interface NewLessonData {
  title: string;
  type: "video" | "document";
  description: string;
  status: "Published" | "Draft";
}

interface ModalLessonProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: NewLessonData) => void;
  moduleTitle?: string;
  initialData?: NewLessonData;
  mode?: "add" | "edit";
}

const blank: NewLessonData = { title: "", type: "video", description: "", status: "Draft" };

const LESSON_TYPES = [
  { id: "video",    icon: Video,    label: "Video",    sub: "MP4 / Youtube" },
  { id: "document", icon: FileText, label: "Document", sub: "PDF / DOCX"    },
] as const;

export const ModalLesson: React.FC<ModalLessonProps> = ({ isOpen, onClose, onSave, moduleTitle, initialData, mode = "add" }) => {
  const [form, setForm] = useState<NewLessonData>(blank);
  const [errors, setErrors] = useState<{ title?: string }>({});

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

  const set = <K extends keyof NewLessonData>(key: K, val: NewLessonData[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSave = () => {
    if (!form.title.trim()) {
      setErrors({ title: "Lesson title is required." });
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
            className="w-full max-w-[520px] bg-white rounded-[24px] shadow-2xl overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="flex justify-between items-start px-8 pt-8 pb-5">
              <div>
                <h2 className="font-['Nunito'] text-[20px] font-[800] text-[#065567]">
                  {mode === "edit" ? "Edit Lesson" : "Add New Lesson"}
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[500] text-[#4A6E75] mt-0.5">
                  {moduleTitle ? `${mode === "edit" ? "Editing in" : "Adding to"}: ${moduleTitle}` : "Add a lesson to the selected module"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-0.5 p-1.5 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* ── Form ── */}
            <div className="px-8 space-y-5">

              {/* Lesson Title */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[12px] font-[700] uppercase text-[#065567]">
                  Lesson Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="e.g Introduction to letter"
                  className="w-full h-[44px] bg-[#F2F2F2] rounded-[12px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
                />
                {errors.title && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.title}</p>
                )}
              </div>

              {/* Lesson Type */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[12px] font-[700] uppercase text-[#065567]">
                  Lesson Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {LESSON_TYPES.map((item) => {
                    const active = form.type === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => set("type", item.id)}
                        className={`flex flex-col items-center justify-center py-4 gap-1.5 rounded-[16px] border transition-all duration-150 ${
                          active
                            ? "border-[#10878B] bg-[#10878B]/5"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <item.icon
                          size={22}
                          strokeWidth={active ? 2 : 1.5}
                          className={active ? "text-[#065567]" : "text-slate-400"}
                        />
                        <span className={`font-['Nunito'] text-[13px] font-[700] ${active ? "text-[#065567]" : "text-slate-400"}`}>
                          {item.label}
                        </span>
                        <span className="font-['Nunito'] text-[10px] text-slate-400">{item.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drag & Drop */}
              <div className="border-2 border-dashed border-slate-200 rounded-[20px] py-7 flex flex-col items-center text-center gap-1 cursor-pointer hover:border-[#10878B]/40 transition-colors group">
                <UploadCloud size={28} className="text-[#065567] group-hover:text-[#10878B] mb-1 transition-colors" />
                <p className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">Drag & Drop Your File Here</p>
                <p className="font-['Nunito'] text-[12px] text-[#10878B] hover:underline">or click to browse</p>
                <p className="font-['Nunito'] text-[10px] text-slate-400 mt-1">Supports MP4,PDF,PPTX up to 500 MB</p>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[12px] font-[700] uppercase text-[#065567]">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="A brief overview of what this Lesson covers"
                  rows={3}
                  className="w-full bg-[#F2F2F2] rounded-[12px] px-4 py-3 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 resize-none transition-shadow"
                />
              </div>

              {/* Status */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[12px] font-[700] uppercase text-[#065567]">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={form.status}
                    onChange={(e) => set("status", e.target.value as "Published" | "Draft")}
                    className="w-full appearance-none bg-white border border-slate-200 rounded-[12px] px-4 h-[44px] font-['Nunito'] text-[14px] font-[500] text-slate-600 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

            </div>

            {/* ── Footer ── */}
            <div className="flex gap-3 px-8 pt-5 pb-8">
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
                {mode === "edit" ? "Save Changes" : "Save Lesson"}
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

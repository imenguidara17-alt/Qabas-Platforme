import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, UploadCloud, FileVideo, XCircle } from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────

export interface UploadRecordingData {
  title: string;
  groupName: string;
  date: string;
  duration: string;
  linkText: string;
}

interface UploadRecordingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (data: UploadRecordingData) => void;
}

// ── Constants ────────────────────────────────────────────────────────────────

const GROUPS = ["Sprouts Group A", "Sprouts Group B", "Buds Group C", "Pioneers Group"];
const DURATIONS = ["10 min", "15 min", "20 min", "25 min", "30 min", "45 min", "60 min"];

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

const blank = (): UploadRecordingData => ({
  title: "",
  groupName: "",
  date: "",
  duration: "",
  linkText: "",
});

// ── Modal ────────────────────────────────────────────────────────────────────

export const UploadRecordingModal: React.FC<UploadRecordingModalProps> = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  const [form, setForm] = useState<UploadRecordingData>(blank());
  const [errors, setErrors] = useState<Partial<Record<keyof UploadRecordingData | "videoFile", string>>>({});
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) { setForm(blank()); setErrors({}); setVideoFile(null); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const set = <K extends keyof UploadRecordingData>(key: K, value: UploadRecordingData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleFilePick = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setErrors((e) => ({ ...e, videoFile: "Please select a valid video file." }));
      return;
    }
    setVideoFile(file);
    setErrors((e) => ({ ...e, videoFile: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!videoFile)            e.videoFile = "Please select a video file.";
    if (!form.title.trim())    e.title     = "Recording title is required.";
    if (!form.groupName)       e.groupName = "Please select a class.";
    if (!form.date)            e.date      = "Please select a date.";
    if (!form.duration)        e.duration  = "Please select a duration.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleUpload = () => {
    if (!validate()) return;
    onUpload(form);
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
                  Upload Recording
                </h2>
                <p className="font-['Nunito'] text-[13px] font-[500] text-[#4A6E75] mt-0.5">
                  Add a recorded session to the class library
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

              {/* Video File */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Video File
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleFilePick(e.target.files?.[0])}
                />
                {videoFile ? (
                  <div className="flex items-center gap-3 h-[72px] bg-[#EAF9F6] border border-[#10878B]/30 rounded-[14px] px-4">
                    <FileVideo className="w-8 h-8 text-[#10878B] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-['Nunito'] text-[13px] font-[700] text-[#065567] truncate">{videoFile.name}</p>
                      <p className="font-['Nunito'] text-[11px] font-[500] text-[#4A6E75]">
                        {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                      </p>
                    </div>
                    <button
                      onClick={() => { setVideoFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="shrink-0 text-slate-400 hover:text-[#F26649] transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFilePick(e.dataTransfer.files[0]); }}
                    className={`w-full h-[88px] rounded-[14px] border-2 border-dashed flex flex-col items-center justify-center gap-1.5 transition-colors ${
                      dragOver
                        ? "border-[#10878B] bg-[#EAF9F6]"
                        : "border-slate-200 bg-[#F2F2F2] hover:border-[#10878B]/50 hover:bg-[#EAF9F6]/40"
                    }`}
                  >
                    <UploadCloud className="w-6 h-6 text-[#10878B]" />
                    <p className="font-['Nunito'] text-[12px] font-[600] text-[#065567]">
                      Click to upload or drag &amp; drop
                    </p>
                    <p className="font-['Nunito'] text-[10px] font-[500] text-slate-400">MP4, MOV, AVI, WebM</p>
                  </button>
                )}
                {errors.videoFile && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.videoFile}</p>
                )}
              </div>

              {/* Recording Title */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Recording Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => { set("title", e.target.value); setErrors((err) => ({ ...err, title: undefined })); }}
                  placeholder="e.g. Letters Alef & Ba — Full Lesson"
                  className="w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow"
                />
                {errors.title && (
                  <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.title}</p>
                )}
              </div>

              {/* Class / Group */}
              <SelectField
                label="Class / Group"
                value={form.groupName}
                onChange={(v) => { set("groupName", v); setErrors((err) => ({ ...err, groupName: undefined })); }}
                placeholder="Select a class"
                options={GROUPS.map((g) => ({ value: g, label: g }))}
              />
              {errors.groupName && (
                <p className="-mt-3 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.groupName}</p>
              )}

              {/* Date + Duration — side by side */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => { set("date", e.target.value); setErrors((err) => ({ ...err, date: undefined })); }}
                    className={`w-full h-[48px] bg-[#F2F2F2] rounded-[14px] px-4 font-['Nunito'] text-[14px] font-[500] outline-none focus:ring-2 focus:ring-[#10878B]/25 transition-shadow ${
                      form.date ? "text-[#065567]" : "text-slate-400"
                    }`}
                  />
                  {errors.date && (
                    <p className="font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.date}</p>
                  )}
                </div>
                <div>
                  <SelectField
                    label="Duration"
                    value={form.duration}
                    onChange={(v) => { set("duration", v); setErrors((err) => ({ ...err, duration: undefined })); }}
                    placeholder="Select"
                    options={DURATIONS.map((d) => ({ value: d, label: d }))}
                  />
                  {errors.duration && (
                    <p className="mt-1 font-['Nunito'] text-[11px] font-bold text-[#F26649]">{errors.duration}</p>
                  )}
                </div>
              </div>

              {/* Lesson Reference (optional) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-['Nunito'] text-[13px] font-[700] text-[#065567]">
                  Lesson Reference
                  <span className="font-[500] text-[#4A6E75] ml-1">(optional)</span>
                </label>
                <input
                  value={form.linkText}
                  onChange={(e) => set("linkText", e.target.value)}
                  placeholder="e.g. Intro to Arabic Letters"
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
                onClick={handleUpload}
                className="flex-1 h-[48px] rounded-full font-['Nunito'] font-[700] text-[14px] text-white bg-[#10878B] hover:bg-[#0d6d70] active:scale-[0.98] transition-all"
              >
                Upload Recording
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
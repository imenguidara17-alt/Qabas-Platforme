"use client";

import * as React from "react";
import { useParams } from "react-router-dom";
import {
  Plus, Paperclip, X, ChevronDown,
  CalendarDays, AlignLeft, Upload, FileText, Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../components/ui/button";
import { TeacherProgramQuizzes } from "./TeacherProgramQuizzes";
import { TeacherProgramSubmissions } from "./TeacherProgramSubmissions";

const assignmentTabs = [
  { id: "assignments", label: "Assignments" },
  { id: "quizzes", label: "Quizzes" },
  { id: "submissions", label: "Submissions" },
];

const classOptions = [
  "Group A", "Group B", "Group C",
  "Sprouts Group A", "Sprouts Group B", "Pioneers Group",
];

interface Assignment {
  id: string;
  title: string;
  className: string;
  submissions: { current: number; total: number; percentage: number };
  deadline: string;
  status: "Active" | "Closed";
  attachmentName?: string;
  attachmentUrl?: string;
}

const initialAssignments: Assignment[] = [
  {
    id: "a1",
    title: "Letter Recognition Worksheet",
    className: "Group B",
    submissions: { current: 2, total: 12, percentage: 30 },
    deadline: "May 10, 2026",
    status: "Active",
  },
  {
    id: "a2",
    title: "Arabic Vocabulary Matching",
    className: "Group A",
    submissions: { current: 10, total: 12, percentage: 90 },
    deadline: "May 10, 2026",
    status: "Active",
  },
  {
    id: "a3",
    title: "Phonics Practice Recording",
    className: "Group C",
    submissions: { current: 12, total: 12, percentage: 100 },
    deadline: "May 10, 2026",
    status: "Closed",
  },
];

const emptyForm = () => ({
  title: "",
  className: "Group A",
  deadline: "",
  instructions: "",
  status: "Active" as "Active" | "Closed",
});

export const TeacherProgramAssignments = () => {
  const { programId } = useParams();
  const [activeTab, setActiveTab] = React.useState("assignments");
  const [assignments, setAssignments] = React.useState<Assignment[]>(initialAssignments);
  const [showModal, setShowModal] = React.useState(false);
  const [form, setForm] = React.useState(emptyForm());
  const [attachedFile, setAttachedFile] = React.useState<File | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const openModal = () => {
    setForm(emptyForm());
    setAttachedFile(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setAttachedFile(null);
  };

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setAttachedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0] ?? null;
    handleFileChange(file);
  };

  const handleSave = () => {
    if (!form.title.trim() || !form.deadline) return;

    const deadlineDate = new Date(form.deadline);
    const formatted = deadlineDate.toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });

    const attachmentUrl = attachedFile ? URL.createObjectURL(attachedFile) : undefined;

    const newAssignment: Assignment = {
      id: `a${Date.now()}`,
      title: form.title.trim(),
      className: form.className,
      submissions: { current: 0, total: 0, percentage: 0 },
      deadline: formatted,
      status: form.status,
      attachmentName: attachedFile?.name,
      attachmentUrl,
    };

    setAssignments((prev) => [newAssignment, ...prev]);
    closeModal();
  };

  const set = (key: keyof ReturnType<typeof emptyForm>, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const ACCEPTED = ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg";

  return (
    <div className="space-y-6 font-['Nunito']">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold text-[#7EA9A9] tracking-wider uppercase mb-1">
            Program ID: {programId}
          </p>
        </div>
        <Button
          onClick={openModal}
          className="rounded-full bg-[#10878B] text-white hover:bg-[#0c6b6e] font-black text-sm px-6 h-10 flex items-center gap-1.5 shadow-none transition-colors shrink-0 self-start sm:self-auto"
        >
          <Plus size={16} className="stroke-[2.5]" />
          <span>Create Assignment</span>
        </Button>
      </div>

      {/* Tab navigation */}
      <div className="bg-slate-100/70 p-1.5 rounded-2xl flex items-center gap-1 w-fit border border-slate-200/30">
        {assignmentTabs.map((tab) => {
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
                  layoutId="activeAssignmentTab"
                  className="absolute inset-0 bg-white rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="pt-2">
        <AnimatePresence mode="wait">
          {activeTab === "assignments" && (
            <motion.div
              key="assignments-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="bg-white border border-slate-100 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.02)] overflow-x-auto p-8"
            >
              <table className="w-full text-left min-w-[700px] border-collapse">
                <thead>
                  <tr className="border-b border-slate-100/80 text-[11px] font-black tracking-wider text-slate-400 uppercase">
                    <th className="pb-4 font-black">Title</th>
                    <th className="pb-4 font-black">Class</th>
                    <th className="pb-4 font-black">Submissions</th>
                    <th className="pb-4 font-black">Deadline</th>
                    <th className="pb-4 font-black">Status</th>
                    <th className="pb-4 font-black">Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {assignments.map((assignment, index) => {
                    const isActiveStatus = assignment.status === "Active";
                    return (
                      <motion.tr
                        key={assignment.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group hover:bg-slate-50/40 transition-colors"
                      >
                        {/* Title */}
                        <td className="py-5 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#FDF8EC] text-[#EFC358] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                              <Paperclip size={14} className="stroke-[2.5]" />
                            </div>
                            <span className="text-xs font-black text-[#065567] tracking-tight">
                              {assignment.title}
                            </span>
                          </div>
                        </td>

                        {/* Class */}
                        <td className="py-5 text-xs font-bold text-[#4A7D88]">
                          {assignment.className}
                        </td>

                        {/* Submissions */}
                        <td className="py-5 pr-8">
                          <div className="flex flex-col gap-1 w-36">
                            <div className="flex items-center justify-between text-[10px] font-black tracking-tight text-[#4A7D88]">
                              <span>{`${assignment.submissions.current}/${assignment.submissions.total}`}</span>
                              <span>{`${assignment.submissions.percentage}%`}</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${assignment.submissions.percentage}%` }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                                className={`h-full rounded-full ${
                                  assignment.submissions.percentage === 100 ? "bg-[#4BBD97]" : "bg-[#10878B]"
                                }`}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Deadline */}
                        <td className="py-5 text-xs font-black text-[#065567]">
                          {assignment.deadline}
                        </td>

                        {/* Status */}
                        <td className="py-5">
                          <span
                            className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-black tracking-wide ${
                              isActiveStatus
                                ? "bg-[#E2F6F0] text-[#4BBD97]"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            {assignment.status}
                          </span>
                        </td>

                        {/* Document download */}
                        <td className="py-5">
                          {assignment.attachmentUrl ? (
                            <a
                              href={assignment.attachmentUrl}
                              download={assignment.attachmentName}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E0F2F2] text-[#10878B] text-[10px] font-black hover:bg-[#CFE7E8] transition-colors"
                            >
                              <Download size={11} className="stroke-[2.5]" />
                              <span className="max-w-25 truncate">
                                {assignment.attachmentName}
                              </span>
                            </a>
                          ) : (
                            <span className="text-[10px] font-bold text-slate-300">—</span>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}

          {activeTab === "quizzes" && (
            <motion.div
              key="quizzes-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <TeacherProgramQuizzes />
            </motion.div>
          )}

          {activeTab === "submissions" && (
            <motion.div
              key="submissions-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <TeacherProgramSubmissions />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Create Assignment Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={(e) => e.target === e.currentTarget && closeModal()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="bg-white rounded-[20px] w-full max-w-120 shadow-2xl overflow-hidden font-['Nunito'] max-h-[90vh] flex flex-col"
            >
              {/* Scrollable body */}
              <div className="p-7 space-y-5 overflow-y-auto flex-1">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-[20px] font-black text-[#065567]">Create Assignment</h3>
                    <p className="text-xs text-[#9D9D9D] mt-0.5">
                      Build an assignment activity for your students
                    </p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors shrink-0 mt-0.5"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Assignment Title */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Assignment Title
                  </label>
                  <div className="relative">
                    <Paperclip
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none"
                    />
                    <input
                      type="text"
                      placeholder="e.g Letter Recognition Worksheet"
                      value={form.title}
                      onChange={(e) => set("title", e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 pl-9 pr-4 py-2.5 text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition"
                    />
                  </div>
                </div>

                {/* Assign to Class */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Assign to Class
                  </label>
                  <div className="relative">
                    <select
                      value={form.className}
                      onChange={(e) => set("className", e.target.value)}
                      className="w-full appearance-none rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#065567] outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 bg-white transition cursor-pointer"
                    >
                      {classOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                  </div>
                </div>

                {/* Deadline */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Deadline
                  </label>
                  <div className="relative">
                    <CalendarDays
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none"
                    />
                    <input
                      type="date"
                      value={form.deadline}
                      onChange={(e) => set("deadline", e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 pl-9 pr-4 py-2.5 text-sm font-semibold text-[#065567] outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition cursor-pointer"
                    />
                  </div>
                </div>

                {/* Instructions */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase flex items-center gap-1.5">
                    <AlignLeft size={12} className="text-[#10878B]" />
                    Instructions
                    <span className="text-slate-300 font-semibold normal-case tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    placeholder="Describe the assignment and what students should do..."
                    value={form.instructions}
                    onChange={(e) => set("instructions", e.target.value)}
                    rows={3}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition resize-none"
                  />
                </div>

                {/* File Attachment */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase flex items-center gap-1.5">
                    <Paperclip size={12} className="text-[#10878B]" />
                    Attachment
                    <span className="text-slate-300 font-semibold normal-case tracking-normal">(optional)</span>
                  </label>

                  {attachedFile ? (
                    /* File preview card */
                    <div className="flex items-center gap-3 px-4 py-3 rounded-2xl border-2 border-[#10878B]/20 bg-[#E0F2F2]">
                      <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                        <FileText size={16} className="text-[#10878B]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-[#065567] truncate">{attachedFile.name}</p>
                        <p className="text-[10px] font-semibold text-[#4A7D88] mt-0.5">
                          {(attachedFile.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                      <button
                        onClick={() => setAttachedFile(null)}
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    /* Drop zone */
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center gap-2 py-6 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${
                        isDragging
                          ? "border-[#10878B] bg-[#E0F2F2]"
                          : "border-slate-200 hover:border-[#10878B]/40 hover:bg-slate-50/60"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                        <Upload size={18} className="text-slate-400" />
                      </div>
                      <div className="text-center">
                        <p className="text-xs font-black text-[#065567]">
                          Click to upload or drag & drop
                        </p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                          PDF, DOC, DOCX, PPT, PPTX, XLS, images
                        </p>
                      </div>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED}
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                  />
                </div>

                {/* Status */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Status
                  </label>
                  <div className="flex items-center gap-2">
                    {(["Active", "Closed"] as const).map((s) => {
                      const isSelected = form.status === s;
                      return (
                        <button
                          key={s}
                          onClick={() => set("status", s)}
                          className={`px-5 py-2 rounded-full text-xs font-black border-2 transition-all ${
                            isSelected
                              ? s === "Active"
                                ? "bg-[#E2F6F0] border-[#4BBD97] text-[#4BBD97]"
                                : "bg-slate-100 border-slate-300 text-slate-500"
                              : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-7 py-4 border-t border-slate-100 flex items-center gap-3 bg-white shrink-0">
                <button
                  onClick={closeModal}
                  className="flex-1 h-10 rounded-full border-2 border-slate-200 text-sm font-black text-[#065567] hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={!form.title.trim() || !form.deadline}
                  className="flex-1 h-10 rounded-full bg-[#10878B] text-white text-sm font-black hover:bg-[#0c6b6e] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Create Assignment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

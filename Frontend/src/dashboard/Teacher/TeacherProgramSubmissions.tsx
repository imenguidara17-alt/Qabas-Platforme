"use client";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Star, MessageSquare, FileText,
  User, BookOpen, AlertCircle, CheckCircle2,
} from "lucide-react";
import { Button } from "../../components/ui/button";

interface Submission {
  id: string;
  student: { name: string; initials: string; bgColor: string; textColor: string };
  className: string;
  assignment: string;
  status: "Graded" | "Submitted" | "Missing";
  grade: number | null;
  feedback: string;
  submittedText?: string;
}

const initialSubmissions: Submission[] = [
  {
    id: "sub1",
    student: { name: "Aisha Mohamed", initials: "AM", bgColor: "bg-[#EBF8F4]", textColor: "text-[#4BBD97]" },
    className: "Group B",
    assignment: "Letter Recognition Worksheet",
    status: "Graded",
    grade: 92,
    feedback: "Excellent work! Very clear understanding of letter shapes.",
    submittedText: "I identified all 26 letters correctly and practiced writing each one three times.",
  },
  {
    id: "sub2",
    student: { name: "Omar Khalid", initials: "OK", bgColor: "bg-[#E2EEFC]", textColor: "text-[#3B82F6]" },
    className: "Group A",
    assignment: "Letter Recognition Worksheet",
    status: "Submitted",
    grade: null,
    feedback: "",
    submittedText: "I completed the worksheet and matched all the letters with their pictures. It was a fun exercise!",
  },
  {
    id: "sub3",
    student: { name: "Sarra Ahmed", initials: "SA", bgColor: "bg-[#F3E8FF]", textColor: "text-[#A855F7]" },
    className: "Group C",
    assignment: "Arabic Vocabulary Matching",
    status: "Missing",
    grade: null,
    feedback: "",
  },
];

const statusStyles: Record<string, string> = {
  Graded: "bg-[#E2F6F0] text-[#4BBD97]",
  Submitted: "bg-[#FFFbeb] text-[#EFC358]",
  Missing: "bg-[#FEE2E2] text-[#F26649]",
};

const statusIcon: Record<string, JSX.Element> = {
  Graded: <CheckCircle2 size={12} className="shrink-0" />,
  Submitted: <Star size={12} className="shrink-0" />,
  Missing: <AlertCircle size={12} className="shrink-0" />,
};

export const TeacherProgramSubmissions = () => {
  const { programId: _programId } = useParams();
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions);
  const [reviewing, setReviewing] = useState<Submission | null>(null);
  const [gradeInput, setGradeInput] = useState("");
  const [feedbackInput, setFeedbackInput] = useState("");
  const [gradeError, setGradeError] = useState("");

  const openReview = (sub: Submission) => {
    setReviewing(sub);
    setGradeInput(sub.grade !== null ? String(sub.grade) : "");
    setFeedbackInput(sub.feedback);
    setGradeError("");
  };

  const closeReview = () => {
    setReviewing(null);
    setGradeError("");
  };

  const handleSubmitGrade = () => {
    const num = Number(gradeInput);
    if (!gradeInput.trim() || isNaN(num) || num < 0 || num > 100) {
      setGradeError("Enter a valid grade between 0 and 100.");
      return;
    }
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === reviewing!.id
          ? { ...s, grade: num, feedback: feedbackInput.trim(), status: "Graded" }
          : s
      )
    );
    closeReview();
  };

  return (
    <div className="font-['Nunito']">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="bg-white border border-slate-100 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.02)] overflow-x-auto p-8"
      >
        <table className="w-full text-left min-w-[750px] border-collapse">
          <thead>
            <tr className="border-b border-slate-100/80 text-[11px] font-black tracking-wider text-slate-400 uppercase">
              <th className="pb-4 font-black">Student</th>
              <th className="pb-4 font-black">Class</th>
              <th className="pb-4 font-black">Assignment</th>
              <th className="pb-4 font-black">Status</th>
              <th className="pb-4 font-black">Grade / Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {submissions.map((sub, index) => (
              <motion.tr
                key={sub.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group hover:bg-slate-50/40 transition-colors"
              >
                {/* Student */}
                <td className="py-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${sub.student.bgColor} ${sub.student.textColor} flex items-center justify-center text-[11px] font-black tracking-wider transition-transform group-hover:scale-105 shrink-0`}>
                      {sub.student.initials}
                    </div>
                    <span className="text-xs font-black text-[#065567] tracking-tight">
                      {sub.student.name}
                    </span>
                  </div>
                </td>

                {/* Class */}
                <td className="py-5 text-xs font-bold text-[#4A7D88]">{sub.className}</td>

                {/* Assignment */}
                <td className="py-5 pr-4">
                  <span className="text-xs font-bold text-[#065567] line-clamp-1">{sub.assignment}</span>
                </td>

                {/* Status */}
                <td className="py-5">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black tracking-wide ${statusStyles[sub.status]}`}>
                    {statusIcon[sub.status]}
                    {sub.status}
                  </span>
                </td>

                {/* Grade / Action */}
                <td className="py-5">
                  {sub.status === "Graded" ? (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11px] font-black bg-[#EBF8F4] text-[#4BBD97]">
                        {sub.grade}%
                      </span>
                      <Button
                        size="sm"
                        onClick={() => openReview(sub)}
                        className="h-7 px-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-black text-[10px] shadow-none transition-colors border-none"
                      >
                        Edit
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => openReview(sub)}
                      className="h-7 px-4 rounded-full bg-[#E8F6F6] hover:bg-[#d5eeee] text-[#10878B] font-black text-[11px] shadow-none transition-colors border-none"
                    >
                      Review
                    </Button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Review Modal */}
      <AnimatePresence>
        {reviewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={(e) => e.target === e.currentTarget && closeReview()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="bg-white rounded-[20px] w-full max-w-[520px] shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Scrollable content */}
              <div className="p-7 space-y-5 overflow-y-auto flex-1">

                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-[20px] font-black text-[#065567]">Review Submission</h3>
                    <p className="text-xs text-[#9D9D9D] mt-0.5">
                      Grade this student and leave feedback
                    </p>
                  </div>
                  <button
                    onClick={closeReview}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors shrink-0 mt-0.5"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Student info card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className={`w-11 h-11 rounded-full ${reviewing.student.bgColor} ${reviewing.student.textColor} flex items-center justify-center text-sm font-black tracking-wider shrink-0`}>
                    {reviewing.student.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-[#065567]">{reviewing.student.name}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-[#4A7D88]">
                        <User size={10} />
                        {reviewing.className}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-bold text-[#4A7D88]">
                        <BookOpen size={10} />
                        {reviewing.assignment}
                      </span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black shrink-0 ${statusStyles[reviewing.status]}`}>
                    {statusIcon[reviewing.status]}
                    {reviewing.status}
                  </span>
                </div>

                {/* Submission content */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase flex items-center gap-1.5">
                    <FileText size={12} className="text-[#10878B]" />
                    Student's Submission
                  </label>

                  {reviewing.submittedText ? (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                      <p className="text-sm font-semibold text-[#065567] leading-relaxed">
                        {reviewing.submittedText}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-2xl border-2 border-dashed border-slate-200 p-6 flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-[#FEE2E2] flex items-center justify-center">
                        <AlertCircle size={18} className="text-[#F26649]" />
                      </div>
                      <p className="text-xs font-black text-slate-500">No submission found</p>
                      <p className="text-[10px] font-semibold text-slate-400">
                        This student has not submitted yet.
                      </p>
                    </div>
                  )}
                </div>

                {/* Grade input */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase flex items-center gap-1.5">
                    <Star size={12} className="text-[#EFC358]" />
                    Grade
                    <span className="text-slate-300 font-semibold normal-case tracking-normal">
                      (0 – 100)
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      placeholder="e.g 85"
                      value={gradeInput}
                      onChange={(e) => {
                        setGradeInput(e.target.value);
                        setGradeError("");
                      }}
                      className={`w-full rounded-2xl border px-4 py-2.5 pr-10 text-sm font-black text-[#065567] placeholder:text-slate-300 outline-none transition focus:ring-2 focus:ring-[#10878B]/10 ${
                        gradeError
                          ? "border-[#F26649] focus:border-[#F26649]"
                          : "border-slate-200 focus:border-[#10878B]"
                      }`}
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-black text-slate-300 pointer-events-none">
                      %
                    </span>
                  </div>

                  {/* Grade visual bar */}
                  {gradeInput && !isNaN(Number(gradeInput)) && Number(gradeInput) >= 0 && Number(gradeInput) <= 100 && (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${gradeInput}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            Number(gradeInput) >= 75
                              ? "bg-[#4BBD97]"
                              : Number(gradeInput) >= 50
                              ? "bg-[#EFC358]"
                              : "bg-[#F26649]"
                          }`}
                        />
                      </div>
                      <span className={`text-[11px] font-black ${
                        Number(gradeInput) >= 75
                          ? "text-[#4BBD97]"
                          : Number(gradeInput) >= 50
                          ? "text-[#EFC358]"
                          : "text-[#F26649]"
                      }`}>
                        {Number(gradeInput) >= 75 ? "Good" : Number(gradeInput) >= 50 ? "Average" : "Poor"}
                      </span>
                    </div>
                  )}

                  {gradeError && (
                    <p className="text-[10px] font-bold text-[#F26649] flex items-center gap-1">
                      <AlertCircle size={10} />
                      {gradeError}
                    </p>
                  )}
                </div>

                {/* Feedback textarea */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase flex items-center gap-1.5">
                    <MessageSquare size={12} className="text-[#10878B]" />
                    Feedback
                    <span className="text-slate-300 font-semibold normal-case tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your feedback for the student here..."
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition resize-none"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="px-7 py-4 border-t border-slate-100 flex items-center gap-3 bg-white shrink-0 rounded-b-[20px]">
                <button
                  onClick={closeReview}
                  className="flex-1 h-10 rounded-full border-2 border-slate-200 text-sm font-black text-[#065567] hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitGrade}
                  className="flex-1 h-10 rounded-full bg-[#10878B] text-white text-sm font-black hover:bg-[#0c6b6e] transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={15} />
                  Submit Grade
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

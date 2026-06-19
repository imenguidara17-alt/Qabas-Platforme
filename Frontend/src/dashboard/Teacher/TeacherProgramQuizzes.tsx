"use client";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { HelpCircle, Plus, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../components/ui/button";

const staticQuizzes = [
  {
    id: "q1",
    title: "Alphabet Letters Quiz",
    className: "Sprouts Group A",
    questionsCount: 10,
    status: "Live",
    attempts: 9,
  },
  {
    id: "q2",
    title: "Colours & Numbers Test",
    className: "Sprouts Group B",
    questionsCount: 8,
    status: "Draft",
    attempts: null,
  },
  {
    id: "q3",
    title: "Basic Vocabulary Check",
    className: "Pioneers Group",
    questionsCount: 12,
    status: "Live",
    attempts: 6,
  },
];

const classOptions = [
  "Group A",
  "Group B",
  "Group C",
  "Sprouts Group A",
  "Sprouts Group B",
  "Pioneers Group",
];

interface QuizQuestion {
  text: string;
  options: [string, string, string, string];
  correctIndex: number;
}

const emptyQuestion = (): QuizQuestion => ({
  text: "",
  options: ["", "", "", ""],
  correctIndex: 0,
});

export const TeacherProgramQuizzes = () => {
  const { programId: _programId } = useParams();

  const [showModal, setShowModal] = useState(false);
  const [quizTitle, setQuizTitle] = useState("");
  const [assignedClass, setAssignedClass] = useState("Group A");
  const [questions, setQuestions] = useState<QuizQuestion[]>([emptyQuestion()]);

  const openModal = () => setShowModal(true);

  const closeModal = () => {
    setShowModal(false);
    setQuizTitle("");
    setAssignedClass("Group A");
    setQuestions([emptyQuestion()]);
  };

  const addQuestion = () =>
    setQuestions((prev) => [...prev, emptyQuestion()]);

  const updateQuestionText = (qi: number, val: string) =>
    setQuestions((prev) =>
      prev.map((q, i) => (i === qi ? { ...q, text: val } : q))
    );

  const updateOption = (qi: number, oi: number, val: string) =>
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qi) return q;
        const opts = [...q.options] as [string, string, string, string];
        opts[oi] = val;
        return { ...q, options: opts };
      })
    );

  const setCorrect = (qi: number, oi: number) =>
    setQuestions((prev) =>
      prev.map((q, i) => (i === qi ? { ...q, correctIndex: oi } : q))
    );

  const handleSave = () => {
    // TODO: persist to backend
    closeModal();
  };

  return (
    <div className="space-y-6 font-['Nunito']">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-black text-[#065567]">Program Quizzes</h2>
          <p className="text-sm font-semibold text-[#4A7D88]">
            Create quiz activities to evaluate student progress.
          </p>
        </div>

        <Button
          onClick={openModal}
          className="rounded-full bg-[#10878B] text-white hover:bg-[#0c6b6e] font-black text-sm px-6 h-10 flex items-center gap-1.5 shadow-none transition-colors shrink-0 self-start sm:self-auto"
        >
          <Plus size={16} className="stroke-[2.5]" />
          <span>Create Quiz</span>
        </Button>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="bg-white border border-slate-100 rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.02)] overflow-x-auto p-8"
      >
        <table className="w-full text-left min-w-[700px] border-collapse">
          <thead>
            <tr className="border-b border-slate-100/80 text-[11px] font-black tracking-wider text-slate-400 uppercase">
              <th className="pb-4 font-black">Quiz Title</th>
              <th className="pb-4 font-black">Class</th>
              <th className="pb-4 font-black">Questions</th>
              <th className="pb-4 font-black">Status / Attempts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {staticQuizzes.map((quiz, index) => {
              const isLive = quiz.status === "Live";
              return (
                <motion.tr
                  key={quiz.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group hover:bg-slate-50/40 transition-colors"
                >
                  <td className="py-5 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F1F3F9] text-[#5C6B89] flex items-center justify-center transition-transform group-hover:scale-105">
                        <HelpCircle size={14} className="stroke-[2.5]" />
                      </div>
                      <span className="text-xs font-black text-[#065567] tracking-tight">
                        {quiz.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 text-xs font-bold text-[#4A7D88]">{quiz.className}</td>
                  <td className="py-5 text-xs font-black text-[#065567]">
                    {quiz.questionsCount} questions
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-black tracking-wide ${
                          isLive ? "bg-[#E2F6F0] text-[#4BBD97]" : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {quiz.status}
                      </span>
                      {quiz.attempts !== null && (
                        <span className="text-[11px] font-bold text-slate-400/80">
                          {quiz.attempts} attempts
                        </span>
                      )}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>

      {/* Create Quiz Modal */}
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
              className="bg-white rounded-[20px] w-full max-w-[480px] shadow-2xl overflow-hidden font-['Nunito']"
            >
              {/* Modal body */}
              <div className="p-7 space-y-5">
                {/* Title row */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-[20px] font-black text-[#065567]">Create Quiz</h3>
                    <p className="text-xs text-[#9D9D9D] mt-0.5">
                      Build a multiple-choice quiz for your students
                    </p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors shrink-0 mt-0.5"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Quiz Title */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Quiz Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g Alphabet Letter Quiz"
                    value={quizTitle}
                    onChange={(e) => setQuizTitle(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition"
                  />
                </div>

                {/* Assign to Class */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-[#065567] tracking-wide uppercase">
                    Assign to Class
                  </label>
                  <div className="relative">
                    <select
                      value={assignedClass}
                      onChange={(e) => setAssignedClass(e.target.value)}
                      className="w-full appearance-none rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#065567] outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 bg-white transition cursor-pointer"
                    >
                      {classOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                  </div>
                </div>

                {/* Questions */}
                <div className="space-y-5 max-h-[38vh] overflow-y-auto pr-0.5">
                  {questions.map((q, qi) => (
                    <div key={qi} className="space-y-3">
                      {/* Question header */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-[#065567]">
                          Question {qi + 1}
                        </span>
                        {qi === questions.length - 1 && (
                          <button
                            onClick={addQuestion}
                            className="flex items-center gap-1 text-xs font-black text-[#10878B] hover:text-[#0c6b6e] transition-colors"
                          >
                            <Plus size={12} className="stroke-[3]" />
                            <span>Add Question</span>
                          </button>
                        )}
                      </div>

                      {/* Question text input */}
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-[#10878B] bg-[#E0F2F2] rounded-md px-1.5 py-0.5 select-none">
                          Q{qi + 1}
                        </span>
                        <input
                          type="text"
                          placeholder="Enter your question here ....."
                          value={q.text}
                          onChange={(e) => updateQuestionText(qi, e.target.value)}
                          className="w-full rounded-2xl border border-slate-200 pl-14 pr-4 py-3 text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none focus:border-[#10878B] focus:ring-2 focus:ring-[#10878B]/10 transition"
                        />
                      </div>

                      {/* Options */}
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => {
                          const isCorrect = q.correctIndex === oi;
                          return (
                            <div
                              key={oi}
                              onClick={() => setCorrect(qi, oi)}
                              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border cursor-pointer transition-all ${
                                isCorrect
                                  ? "bg-[#CFE7E8] border-[#10878B]/25"
                                  : "bg-white border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              {/* Radio indicator */}
                              <div
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                                  isCorrect
                                    ? "border-[#10878B] bg-[#10878B]"
                                    : "border-slate-300 bg-white"
                                }`}
                              >
                                {isCorrect && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                              </div>
                              <input
                                type="text"
                                placeholder={`Option ${oi + 1}`}
                                value={opt}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => updateOption(qi, oi, e.target.value)}
                                className="flex-1 bg-transparent text-sm font-semibold text-[#065567] placeholder:text-slate-300 outline-none"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-7 py-4 border-t border-slate-100 flex items-center gap-3 bg-white">
                <button
                  onClick={closeModal}
                  className="flex-1 h-10 rounded-full border-2 border-slate-200 text-sm font-black text-[#065567] hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 h-10 rounded-full bg-[#10878B] text-white text-sm font-black hover:bg-[#0c6b6e] transition-colors"
                >
                  Save Quiz
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Trophy, RotateCcw, Mic, Send, ChevronDown } from "lucide-react";
import { activities } from "./data";
import { KidModal } from "./components/KidModal";
import { KidToast } from "./components/KidToast";

interface Props {
  onNavigate?: (page: "home" | "learn" | "activities" | "rewards" | "profile") => void;
}

const quizQuestions = [
  { q: "What is the first letter of the Arabic alphabet?",   opts: ["ب", "أ", "ج", "د"],                                          ans: 1, emoji: "🔤" },
  { q: "How do you say 'hello' in Arabic?",                  opts: ["Shukran", "Marhaba", "Ma'a salama", "Na'am"],                 ans: 1, emoji: "👋" },
  { q: "Which surah is called 'The Opening'?",               opts: ["Al-Baqara", "Al-Ikhlas", "Al-Fatiha", "An-Nas"],             ans: 2, emoji: "📖" },
  { q: "How many letters are in the Arabic alphabet?",       opts: ["22", "24", "28", "30"],                                      ans: 2, emoji: "🔢" },
  { q: "What does 'Bismillah' mean?",                        opts: ["Praise God", "In the name of God", "Thank God", "God is great"], ans: 1, emoji: "✨" },
];

type QuizState = "idle" | "active" | "done";
type SubmitStep = "form" | "recording" | "done";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 18, delay: i * 0.07 },
  }),
};

export const KidActivitiesPage = ({ onNavigate }: Props): JSX.Element => {
  // ── Quiz ──────────────────────────────────────────────────────────
  const [quizState, setQuizState]   = useState<QuizState>("idle");
  const [currentQ, setCurrentQ]     = useState(0);
  const [selected, setSelected]     = useState<number | null>(null);
  const [answers, setAnswers]       = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
  const [lastAnswers, setLastAnswers] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
  const [reviewOpen, setReviewOpen] = useState(false);

  const score = answers.filter((a, i) => a === quizQuestions[i].ans).length;
  const lastScore = lastAnswers.filter((a, i) => a === quizQuestions[i].ans).length;
  const question = quizQuestions[currentQ];

  const handleSelect = (oi: number) => {
    if (selected !== null) return;
    setSelected(oi);
    const next = [...answers];
    next[currentQ] = oi;
    setAnswers(next);
  };

  const handleNext = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setLastAnswers([...answers]);
      setQuizState("done");
    }
  };

  const handleRestart = () => {
    setQuizState("idle");
    setCurrentQ(0);
    setSelected(null);
    setAnswers(Array(quizQuestions.length).fill(null));
  };

  // ── Submit assignment ─────────────────────────────────────────────
  const [submitOpen,   setSubmitOpen]   = useState(false);
  const [submitStep,   setSubmitStep]   = useState<SubmitStep>("form");
  const [note,         setNote]         = useState("");
  const [recSeconds,   setRecSeconds]   = useState(0);
  const [recDone,      setRecDone]      = useState(false);
  const recTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = () => {
    setSubmitStep("recording");
    setRecSeconds(0);
    recTimer.current = setInterval(() => {
      setRecSeconds((s) => {
        if (s >= 4) {
          clearInterval(recTimer.current!);
          setSubmitStep("form");
          setRecDone(true);
          return 5;
        }
        return s + 1;
      });
    }, 1000);
  };

  useEffect(() => () => { if (recTimer.current) clearInterval(recTimer.current); }, []);

  const handleSubmit = () => {
    setSubmitStep("done");
  };

  const closeSubmit = () => {
    setSubmitOpen(false);
    setTimeout(() => { setSubmitStep("form"); setNote(""); setRecDone(false); setRecSeconds(0); }, 300);
  };

  // ── Task toggle ───────────────────────────────────────────────────
  const [completedActivities, setCompletedActivities] = useState<string[]>([]);
  const toggleActivity = (title: string) =>
    setCompletedActivities((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );

  // ── Toast ─────────────────────────────────────────────────────────
  const [toast, setToast] = useState<{ show: boolean; msg: string; emoji: string }>({ show: false, msg: "", emoji: "" });
  const showToast = (msg: string, emoji: string) => setToast({ show: true, msg, emoji });
  const hideToast = () => setToast((t) => ({ ...t, show: false }));

  return (
    <div className="space-y-5">
      <KidToast show={toast.show} message={toast.msg} emoji={toast.emoji} onClose={hideToast} />

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="rounded-[24px] bg-white p-5 border border-[#E6F4F5] shadow-sm"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9BBEC4]">Activities</p>
        <h2 className="mt-1 text-2xl font-black text-[#065567]">Daily challenges ⚡</h2>
        <p className="mt-1 text-sm text-[#4A7D88]">Complete quizzes and earn XP!</p>
      </motion.div>

      {/* ── Quick Quiz ── */}
      <motion.div
        custom={0} variants={cardVariants} initial="hidden" animate="visible"
        className="rounded-[24px] overflow-hidden border border-[#E6F4F5] shadow-sm bg-white"
      >
        <div className="bg-gradient-to-r from-[#f26649] to-[#e04a2a] p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Quick quiz</p>
              <h3 className="mt-1 text-xl font-black">Arabic Knowledge</h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-white/20 px-3 py-1.5 text-sm font-bold">+80 XP</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-xl">⚡</div>
            </div>
          </div>
        </div>

        <div className="p-5">
          <AnimatePresence mode="wait">
            {quizState === "idle" && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-4">
                <div className="text-5xl mb-4">🧠</div>
                <p className="font-black text-[#065567] text-lg">5 questions · 2 minutes</p>
                <p className="mt-1 text-sm text-[#4A7D88]">Test your Arabic & Quran knowledge!</p>
                <motion.button
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => setQuizState("active")}
                  className="mt-6 rounded-2xl bg-[#f26649] px-8 py-3 font-black text-white shadow-[0_6px_20px_rgba(242,102,73,0.35)]"
                >
                  Start quiz →
                </motion.button>
              </motion.div>
            )}

            {quizState === "active" && (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              >
                {/* Progress bar */}
                <div className="flex items-center gap-2 mb-5">
                  {quizQuestions.map((_, i) => (
                    <div key={i} className={`h-2 flex-1 rounded-full transition-all ${
                      i < currentQ ? (answers[i] === quizQuestions[i].ans ? "bg-[#10878b]" : "bg-[#f26649]")
                        : i === currentQ ? "bg-[#efc358]" : "bg-[#E6F4F5]"
                    }`} />
                  ))}
                  <span className="ml-2 text-xs font-bold text-[#9BBEC4] shrink-0">{currentQ + 1}/{quizQuestions.length}</span>
                </div>

                <div className="mb-5">
                  <span className="text-3xl">{question.emoji}</span>
                  <p className="mt-2 text-lg font-black text-[#065567]">{question.q}</p>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {question.opts.map((opt, oi) => {
                    let style = "border-2 border-[#E6F4F5] bg-[#F8FAFB] text-[#065567]";
                    if (selected !== null) {
                      if (oi === question.ans) style = "border-2 border-[#10878b] bg-[#E6F4F5] text-[#065567]";
                      else if (oi === selected) style = "border-2 border-[#f26649] bg-[#FFF0ED] text-[#f26649]";
                      else style = "border-2 border-[#E6F4F5] bg-[#F8FAFB] text-[#9BBEC4]";
                    }
                    return (
                      <motion.button
                        key={oi}
                        whileHover={selected === null ? { scale: 1.02 } : {}}
                        whileTap={selected === null ? { scale: 0.97 } : {}}
                        onClick={() => handleSelect(oi)}
                        className={`rounded-2xl p-4 text-left font-bold transition-all ${style} ${selected === null ? "cursor-pointer hover:border-[#10878b]" : "cursor-default"}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-black shadow-sm">
                            {["A", "B", "C", "D"][oi]}
                          </span>
                          <span className="text-sm">{opt}</span>
                          {selected !== null && oi === question.ans && <CheckCircle2 className="ml-auto h-5 w-5 text-[#10878b]" />}
                          {selected !== null && oi === selected && oi !== question.ans && <XCircle className="ml-auto h-5 w-5 text-[#f26649]" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selected !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className={`mt-4 flex items-center justify-between rounded-2xl p-4 ${selected === question.ans ? "bg-[#E6F4F5]" : "bg-[#FFF0ED]"}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{selected === question.ans ? "🎉" : "💪"}</span>
                        <p className={`font-black ${selected === question.ans ? "text-[#10878b]" : "text-[#f26649]"}`}>
                          {selected === question.ans ? "Correct! +16 XP" : "Not quite — keep going!"}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={handleNext}
                        className="rounded-2xl bg-[#10878b] px-5 py-2 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]"
                      >
                        {currentQ < quizQuestions.length - 1 ? "Next →" : "Finish!"}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {quizState === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="text-center py-4"
              >
                <motion.div
                  initial={{ rotate: -10, scale: 0 }} animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                  className="text-6xl mb-4"
                >
                  {score >= 4 ? "🏆" : score >= 3 ? "🌟" : "💪"}
                </motion.div>
                <p className="text-2xl font-black text-[#065567]">{score}/{quizQuestions.length} correct!</p>
                <p className="mt-1 text-sm text-[#4A7D88]">
                  {score >= 4 ? "Amazing work! You're a star!" : score >= 3 ? "Great job! Keep practicing!" : "Good effort! Try again!"}
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <div className="rounded-2xl bg-[#E6F4F5] px-4 py-2">
                    <p className="text-xs text-[#4A7D88]">XP earned</p>
                    <p className="font-black text-[#10878b]">+{score * 16} XP</p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF9EC] px-4 py-2">
                    <p className="text-xs text-[#7A6030]">Score</p>
                    <p className="font-black text-[#B8860B]">{Math.round((score / quizQuestions.length) * 100)}%</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={handleRestart}
                    className="flex items-center gap-2 rounded-2xl bg-[#E6F4F5] px-5 py-2.5 font-bold text-[#065567]">
                    <RotateCcw className="h-4 w-4" /> Try again
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    onClick={() => { setReviewOpen(true); }}
                    className="flex items-center gap-2 rounded-2xl bg-[#065567] px-5 py-2.5 font-bold text-white">
                    Review answers
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => onNavigate?.("rewards")}
                    className="flex items-center gap-2 rounded-2xl bg-[#10878b] px-5 py-2.5 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]">
                    <Trophy className="h-4 w-4" /> Rewards
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Assignment + Review + Tasks ── */}
      <div className="grid gap-3 sm:grid-cols-3">

        {/* Assignment card */}
        <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-white border border-[#E6F4F5] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-br from-[#efc358] to-[#d4a500] p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-2xl">📋</span>
              <span className="rounded-xl bg-white/20 px-2.5 py-1 text-xs font-bold">+100 XP</span>
            </div>
            <h3 className="mt-2 font-black">Assignment</h3>
          </div>
          <div className="p-4">
            <p className="text-sm text-[#4A7D88]">Record your Quran recitation for review.</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="rounded-xl bg-[#FFF9EC] px-2.5 py-1 text-xs font-bold text-[#B8860B]">Due tomorrow</span>
              <motion.button
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                onClick={() => { setSubmitOpen(true); setSubmitStep("form"); }}
                className="rounded-xl bg-[#efc358] px-3 py-1.5 text-xs font-black text-white shadow-[0_3px_10px_rgba(239,195,88,0.4)]"
              >
                Submit →
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Quiz Review card */}
        <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-white border border-[#E6F4F5] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-br from-[#10878b] to-[#065567] p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-2xl">📊</span>
              <span className="rounded-xl bg-white/20 px-2.5 py-1 text-xs font-bold">
                {lastAnswers.some((a) => a !== null)
                  ? `${Math.round((lastScore / quizQuestions.length) * 100)}%`
                  : "—"}
              </span>
            </div>
            <h3 className="mt-2 font-black">Quiz review</h3>
          </div>
          <div className="p-4">
            <p className="text-sm text-[#4A7D88]">See your last quiz answers and tips.</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="rounded-xl bg-[#E6F4F5] px-2.5 py-1 text-xs font-bold text-[#10878b]">
                {lastAnswers.some((a) => a !== null) ? "Last attempt" : "No attempt yet"}
              </span>
              <motion.button
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                onClick={() => {
                  if (!lastAnswers.some((a) => a !== null)) {
                    showToast("Complete the quiz first!", "⚡");
                  } else {
                    setReviewOpen(true);
                  }
                }}
                className="rounded-xl bg-[#10878b] px-3 py-1.5 text-xs font-black text-white shadow-[0_3px_10px_rgba(16,135,139,0.3)]"
              >
                Review →
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Daily tasks */}
        <motion.div custom={3} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-white border border-[#E6F4F5] shadow-sm p-4 space-y-2">
          <p className="font-black text-[#065567]">Today's tasks</p>
          {activities.map((act) => {
            const done = completedActivities.includes(act.title) || !!act.completed;
            return (
              <motion.button key={act.title} whileTap={{ scale: 0.97 }} onClick={() => toggleActivity(act.title)}
                className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${done ? "bg-[#E6F4F5]" : "bg-[#F8FAFB]"}`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${done ? "bg-[#10878b]" : "bg-[#E6F4F5]"}`}>
                  {done ? <CheckCircle2 className="h-4 w-4 text-white" /> : <span className="text-sm">⭐</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-bold ${done ? "line-through text-[#9BBEC4]" : "text-[#065567]"}`}>{act.title}</p>
                  <p className="text-[10px] text-[#9BBEC4]">{act.reward}</p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* ── Submit Assignment Modal ── */}
      <KidModal open={submitOpen} onClose={closeSubmit} title="📋 Submit Assignment">
        <AnimatePresence mode="wait">
          {submitStep === "done" ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }} className="text-center py-4">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-black text-[#065567]">Assignment submitted!</h3>
              <p className="mt-2 text-sm text-[#4A7D88]">Your teacher will review it soon. +100 XP earned!</p>
              <div className="mt-4 rounded-2xl bg-[#E6F4F5] px-6 py-3 inline-block">
                <p className="font-black text-[#10878b] text-lg">+100 XP 🌟</p>
              </div>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={closeSubmit}
                className="mt-6 block w-full rounded-2xl bg-[#10878b] py-3 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]">
                Done ✅
              </motion.button>
            </motion.div>
          ) : submitStep === "recording" ? (
            <motion.div key="recording" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f26649] text-white shadow-[0_0_0_12px_rgba(242,102,73,0.2)]">
                <Mic className="h-8 w-8" />
              </motion.div>
              <p className="mt-5 text-lg font-black text-[#065567]">Recording…</p>
              <p className="mt-1 text-4xl font-black text-[#f26649]">{recSeconds}s</p>
              <div className="mt-3 flex justify-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div key={i} animate={{ scaleY: recSeconds > i ? [1, 2, 1] : 1 }}
                    transition={{ duration: 0.4, repeat: recSeconds > i ? Infinity : 0, delay: i * 0.1 }}
                    className="w-2 rounded-full bg-[#f26649]" style={{ height: 20 }} />
                ))}
              </div>
              <p className="mt-3 text-sm text-[#9BBEC4]">Recording will stop automatically</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="rounded-2xl bg-[#FFF9EC] p-4">
                <p className="text-xs font-bold text-[#B8860B] uppercase tracking-wide">Assignment</p>
                <p className="mt-1 font-black text-[#065567]">Record your recitation of Al-Fatiha</p>
                <p className="mt-1 text-xs text-[#7A6030]">Due: Tomorrow · +100 XP</p>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-[#4A7D88]">Notes (optional)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="Add a note for your teacher..."
                  className="mt-2 w-full rounded-2xl border-2 border-[#E6F4F5] bg-[#F8FAFB] p-3 text-sm text-[#065567] placeholder:text-[#9BBEC4] outline-none focus:border-[#10878b] transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={startRecording}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 py-3 font-bold text-sm transition-all ${
                  recDone
                    ? "border-[#10878b] bg-[#E6F4F5] text-[#10878b]"
                    : "border-[#f26649] bg-[#FFF0ED] text-[#f26649] hover:bg-[#f26649] hover:text-white"
                }`}
              >
                {recDone ? (
                  <><CheckCircle2 className="h-4 w-4" /> Recorded (5s) — tap to re-record</>
                ) : (
                  <><Mic className="h-4 w-4" /> Record your voice (5 seconds)</>
                )}
              </motion.button>

              {!recDone && (
                <p className="text-center text-xs text-[#9BBEC4]">You can submit with or without a voice recording</p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10878b] py-3 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]"
              >
                <Send className="h-4 w-4" /> Submit assignment
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </KidModal>

      {/* ── Quiz Review Modal ── */}
      <KidModal open={reviewOpen} onClose={() => setReviewOpen(false)} title="📊 Quiz Review">
        <div className="space-y-4">
          {/* Score summary */}
          <div className="flex items-center gap-4 rounded-2xl bg-[#E6F4F5] p-4">
            <div className="text-4xl">{lastScore >= 4 ? "🏆" : lastScore >= 3 ? "🌟" : "💪"}</div>
            <div>
              <p className="font-black text-[#065567] text-lg">{lastScore}/{quizQuestions.length} correct</p>
              <p className="text-sm text-[#4A7D88]">Score: {Math.round((lastScore / quizQuestions.length) * 100)}% · +{lastScore * 16} XP</p>
            </div>
          </div>

          {/* Question breakdown */}
          <div className="space-y-3">
            {quizQuestions.map((qItem, i) => {
              const given = lastAnswers[i];
              const correct = given === qItem.ans;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`rounded-2xl p-4 ${correct ? "bg-[#E6F4F5]" : "bg-[#FFF0ED]"}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl shrink-0">{correct ? "✅" : "❌"}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#065567]">{qItem.q}</p>
                      <div className="mt-2 space-y-1 text-xs">
                        {given !== null && given !== qItem.ans && (
                          <p className="text-[#f26649]">
                            Your answer: <span className="font-black">{qItem.opts[given]}</span>
                          </p>
                        )}
                        <p className={correct ? "text-[#10878b]" : "text-[#065567]"}>
                          Correct answer: <span className="font-black">{qItem.opts[qItem.ans]}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex gap-3 pt-2">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => { setReviewOpen(false); handleRestart(); }}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#E6F4F5] py-3 font-bold text-[#065567]">
              <RotateCcw className="h-4 w-4" /> Try again
            </motion.button>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => setReviewOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#10878b] py-3 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]">
              <ChevronDown className="h-4 w-4 rotate-180" /> Done
            </motion.button>
          </div>
        </div>
      </KidModal>

    </div>
  );
};

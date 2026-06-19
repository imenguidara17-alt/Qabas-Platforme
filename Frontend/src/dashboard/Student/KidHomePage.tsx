import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, Video, X } from "lucide-react";
import { KidProgressBar } from "./components/KidProgressBar";
import { KidToast } from "./components/KidToast";
import { quickActions, homeHighlights } from "./data";
import { useKid } from "../../context/KidContext";

type PageKey = "home" | "learn" | "activities" | "rewards" | "profile";

interface Props {
  onNavigate?: (page: PageKey) => void;
}

const streakDays = ["M", "T", "W", "T", "F", "S", "S"];
const completedDays = [0, 1, 2, 3, 4, 5];

type JoinStep = "idle" | "connecting" | "live";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 18, delay: i * 0.07 },
  }),
};

export const KidHomePage = ({ onNavigate }: Props): JSX.Element => {
  const { selectedChild } = useKid();
  const [joinStep, setJoinStep] = useState<JoinStep>("idle");
  const [toast, setToast]       = useState<{ show: boolean; msg: string; emoji: string }>({ show: false, msg: "", emoji: "" });

  const showToast = (msg: string, emoji: string) => setToast({ show: true, msg, emoji });
  const hideToast = () => setToast((t) => ({ ...t, show: false }));

  const handleJoin = () => {
    setJoinStep("connecting");
    setTimeout(() => setJoinStep("live"), 2000);
  };

  return (
    <div className="space-y-5">
      <KidToast show={toast.show} message={toast.msg} emoji={toast.emoji} onClose={hideToast} />

      {/* ── Live Session Overlay ── */}
      <AnimatePresence>
        {joinStep !== "idle" && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative w-full max-w-md rounded-[28px] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.25)] overflow-hidden"
              >
                {joinStep === "live" && (
                  <button onClick={() => { setJoinStep("idle"); showToast("See you next time! 👋", "😊"); }}
                    className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-white">
                    <X className="h-4 w-4" />
                  </button>
                )}

                {joinStep === "connecting" ? (
                  <div className="p-8 text-center">
                    <motion.div
                      animate={{ rotate: 360 }} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#10878b] border-t-transparent"
                    />
                    <p className="text-xl font-black text-[#065567]">Connecting you…</p>
                    <p className="mt-2 text-sm text-[#4A7D88]">Joining teacher Yara's classroom</p>
                    <div className="mt-4 flex justify-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
                          className="h-2 w-2 rounded-full bg-[#10878b]" />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* Fake live header */}
                    <div className="bg-gradient-to-r from-[#10878b] to-[#065567] p-5 text-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1 text-xs font-bold">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" /> LIVE
                          </span>
                          <span className="text-sm font-bold">Arabic fun with Yara</span>
                        </div>
                        <div className="text-sm font-bold">12 students</div>
                      </div>
                    </div>
                    <div className="p-6 text-center">
                      <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 14 }}
                        className="text-6xl mb-4"
                      >
                        🎉
                      </motion.div>
                      <p className="text-xl font-black text-[#065567]">You're in the classroom!</p>
                      <p className="mt-2 text-sm text-[#4A7D88]">Teacher Yara is waiting for you. Listen carefully and have fun!</p>

                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {["🎤 Mic", "📷 Camera", "✋ Raise hand"].map((btn) => (
                          <motion.button key={btn} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.94 }}
                            onClick={() => showToast(`${btn.split(" ")[1]} toggled!`, btn.split(" ")[0])}
                            className="rounded-xl bg-[#E6F4F5] py-2.5 text-xs font-bold text-[#065567]">
                            {btn}
                          </motion.button>
                        ))}
                      </div>

                      <div className="mt-4 rounded-2xl bg-[#FFF9EC] p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#efc358] text-white">
                            <Video className="h-5 w-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-bold text-[#B8860B]">Today's topic</p>
                            <p className="font-black text-[#065567] text-sm">Arabic letters review</p>
                          </div>
                        </div>
                      </div>

                      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        onClick={() => { setJoinStep("idle"); showToast("Great session! +30 XP 🌟", "🎉"); }}
                        className="mt-5 w-full rounded-2xl bg-[#f26649] py-3 font-black text-white shadow-[0_4px_12px_rgba(242,102,73,0.3)]">
                        Leave session
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* ── Welcome Hero ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#10878b] via-[#0d6e73] to-[#065567] p-6 shadow-[0_16px_40px_rgba(16,135,139,0.3)]"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -right-4 -bottom-10 h-32 w-32 rounded-full bg-white/5" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Welcome back</p>
            <h2 className="mt-1.5 text-2xl font-black text-white sm:text-3xl">
              Hello, {selectedChild?.name ?? "Learner"}! 👋
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-white/70">Your adventure is waiting — let's learn today!</p>
          </div>
          <div className="flex items-center gap-4 self-start rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:self-auto">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#efc358]/20 text-4xl">🌟</div>
            <div>
              <p className="text-xs font-semibold text-white/60">Current level</p>
              <p className="mt-0.5 text-3xl font-black text-[#efc358]">{selectedChild?.progress ?? 72}</p>
              <p className="text-xs font-semibold text-white/50">points</p>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <div className="flex justify-between text-xs font-bold text-white/70">
            <span>XP Progress</span>
            <span className="text-[#efc358]">820 / 1200 XP</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/15">
            <motion.div initial={{ width: 0 }} animate={{ width: "68%" }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.4 }}
              className="h-3 rounded-full bg-gradient-to-r from-[#efc358] to-[#f0a500] shadow-[0_2px_8px_rgba(239,195,88,0.5)]" />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate?.("learn")}
            className="flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-black text-[#10878b] shadow-[0_4px_14px_rgba(0,0,0,0.15)]">
            Continue learning <ArrowRight className="h-4 w-4" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate?.("activities")}
            className="flex items-center gap-2 rounded-2xl bg-white/15 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm border border-white/20">
            Quick quiz ⚡
          </motion.button>
        </div>
      </motion.div>

      {/* ── Streak + Live session ── */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Streak */}
        <motion.div custom={0} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-white p-5 shadow-sm border border-[#E6F4F5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9BBEC4]">Weekly streak</p>
              <p className="mt-1 text-2xl font-black text-[#065567]">6 days 🔥</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0ED] text-2xl">🔥</div>
          </div>
          <div className="mt-4 flex items-center gap-1.5">
            {streakDays.map((day, i) => {
              const done = completedDays.includes(i);
              return (
                <motion.div key={i}
                  initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05 * i + 0.3, type: "spring", stiffness: 300 }}
                  className={`flex h-9 w-9 flex-1 flex-col items-center justify-center rounded-xl text-xs font-black ${
                    done ? "bg-[#10878b] text-white shadow-[0_3px_10px_rgba(16,135,139,0.3)]" : "bg-[#E6F4F5] text-[#9BBEC4]"
                  }`}
                >
                  <span className="text-[8px]">{day}</span>
                  {done && <span className="text-[10px]">⭐</span>}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Today's live session */}
        <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-gradient-to-br from-[#FFF9EC] to-[#FFF3D0] p-5 shadow-sm border border-[#F2D390]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8860B]">Today's session</p>
          <div className="mt-3 flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#efc358] shadow-[0_4px_12px_rgba(239,195,88,0.4)]">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-black text-[#065567]">Arabic fun with teacher Yara</p>
              <p className="mt-0.5 text-sm font-semibold text-[#7A6030]">Today at 4:00 PM</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-xl bg-[#10878b] px-3 py-1.5 text-xs font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Live now
            </span>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={handleJoin}
              className="rounded-xl bg-[#065567] px-3 py-1.5 text-xs font-bold text-white">
              Join →
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ── Quick actions ── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-black text-[#065567]">Quick actions</h3>
          <span className="rounded-xl bg-[#E6F4F5] px-3 py-1 text-xs font-bold text-[#10878b]">Ready!</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {quickActions.map((action, i) => (
            <motion.button key={action.title}
              custom={i + 2} variants={cardVariants} initial="hidden" animate="visible"
              whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate?.(["learn", "activities", "rewards"][i] as PageKey)}
              className="flex flex-col gap-3 rounded-[22px] bg-white p-5 text-left shadow-sm border border-[#E6F4F5] hover:shadow-[0_12px_30px_rgba(6,85,103,0.1)]"
            >
              <div className={`${action.iconBackground}`}>
                <action.Icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-black text-[#065567]">{action.title}</p>
                <p className="mt-0.5 text-sm text-[#4A7D88]">{action.subtitle}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[#E6F4F5] px-2.5 py-1 text-xs font-bold text-[#10878b]">{action.reward}</span>
                <ArrowRight className="h-4 w-4 text-[#10878b]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Highlights ── */}
      <div className="grid gap-3 sm:grid-cols-3">
        {homeHighlights.map((h, i) => (
          <motion.div key={h.title} custom={i + 5} variants={cardVariants} initial="hidden" animate="visible"
            className="rounded-[22px] bg-white p-5 shadow-sm border border-[#E6F4F5]">
            <div className="text-2xl">{["📚", "🏅", "📊"][i]}</div>
            <h4 className="mt-2 font-black text-[#065567]">{h.title}</h4>
            <p className="mt-1 text-sm text-[#4A7D88]">{h.description}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Overall progress ── */}
      <motion.div custom={8} variants={cardVariants} initial="hidden" animate="visible"
        className="rounded-[22px] bg-white p-5 shadow-sm border border-[#E6F4F5]">
        <h3 className="font-black text-[#065567]">My Progress</h3>
        <div className="mt-4 space-y-4">
          <KidProgressBar value={78} label="Arabic Learning"  color="bg-[#10878b]" />
          <KidProgressBar value={54} label="Quran Learning"   color="bg-[#efc358]" />
          <KidProgressBar value={92} label="Islamic Values"   color="bg-[#f26649]" />
        </div>
      </motion.div>
    </div>
  );
};

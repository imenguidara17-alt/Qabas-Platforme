import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Medal, Trophy, Edit3, Check } from "lucide-react";
import { KidProgressBar } from "./components/KidProgressBar";
import { KidModal } from "./components/KidModal";
import { KidToast } from "./components/KidToast";
import { profileStats, upcomingSessions } from "./data";
import { useKid } from "../../context/KidContext";

interface Props {
  onNavigate?: (page: "home" | "learn" | "activities" | "rewards" | "profile") => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 18, delay: i * 0.08 },
  }),
};

const statColors = ["bg-[#10878b]", "bg-[#efc358]", "bg-[#f26649]", "bg-[#7C5CBF]"];

const sessionTypeColors: Record<string, string> = {
  Live:  "bg-[#E6F4F5] text-[#10878b]",
  Play:  "bg-[#FFF9EC] text-[#B8860B]",
  Story: "bg-[#FFF0ED] text-[#f26649]",
};

const avatarEmojis = ["⭐", "🦁", "🐬", "🦋", "🐢", "🦊", "🌟", "🎨"];

export const KidProfilePage = ({ onNavigate }: Props): JSX.Element => {
  const { selectedChild } = useKid();
  const initial = selectedChild?.name?.[0]?.toUpperCase() ?? "Q";

  // Edit modal
  const [editOpen,    setEditOpen]    = useState(false);
  const [editName,    setEditName]    = useState(selectedChild?.name ?? "Learner");
  const [editAge,     setEditAge]     = useState(String(selectedChild?.age ?? 7));
  const [editAvatar,  setEditAvatar]  = useState(0);
  const [savedName,   setSavedName]   = useState(selectedChild?.name ?? "Learner");

  const handleSaveProfile = () => {
    setSavedName(editName);
    setEditOpen(false);
    showToast("Profile updated! 🎉", "✅");
  };

  // Calendar sessions
  const [addedSessions, setAddedSessions] = useState<string[]>([]);
  const toggleCalendar = (title: string) => {
    const added = !addedSessions.includes(title);
    setAddedSessions((prev) =>
      added ? [...prev, title] : prev.filter((t) => t !== title)
    );
    showToast(added ? "Added to calendar! 📅" : "Removed from calendar", added ? "✅" : "🗑️");
  };

  // Toast
  const [toast, setToast] = useState<{ show: boolean; msg: string; emoji: string }>({ show: false, msg: "", emoji: "" });
  const showToast = (msg: string, emoji: string) => setToast({ show: true, msg, emoji });
  const hideToast = () => setToast((t) => ({ ...t, show: false }));

  const displayName = savedName || selectedChild?.name || "Learner";
  const displayInitial = displayName[0]?.toUpperCase() ?? "Q";

  return (
    <div className="space-y-5">
      <KidToast show={toast.show} message={toast.msg} emoji={toast.emoji} onClose={hideToast} />

      {/* Profile hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#10878b] to-[#065567] p-6 shadow-[0_16px_40px_rgba(16,135,139,0.25)]"
      >
        <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/5" />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <motion.div whileHover={{ scale: 1.06, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative self-start">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 text-4xl font-black text-white backdrop-blur-sm border border-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              {editAvatar > 0 ? avatarEmojis[editAvatar - 1] : displayInitial}
            </div>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={() => setEditOpen(true)}
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-xl bg-[#efc358] shadow-[0_4px_12px_rgba(239,195,88,0.4)]">
              <Edit3 className="h-3.5 w-3.5 text-white" />
            </motion.button>
          </motion.div>

          <div className="flex-1">
            <div className="flex flex-wrap items-start gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">My profile</p>
                <h2 className="mt-1 text-2xl font-black text-white">{displayName}</h2>
                <p className="mt-0.5 text-sm text-white/70">
                  {selectedChild?.age ?? 7} years old · {selectedChild?.program ?? "Bareem Qabas"}
                </p>
              </div>
              <span className="rounded-2xl border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                Active learner ✨
              </span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs font-bold text-white/70">
                <span>Level progress</span>
                <span className="text-[#efc358]">{selectedChild?.progress ?? 72}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  initial={{ width: 0 }} animate={{ width: `${selectedChild?.progress ?? 72}%` }}
                  transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }}
                  className="h-3 rounded-full bg-[#efc358] shadow-[0_2px_8px_rgba(239,195,88,0.5)]" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profileStats.map((stat, i) => (
          <motion.div key={stat.label} custom={i} variants={cardVariants} initial="hidden" animate="visible"
            whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-[20px] bg-white border border-[#E6F4F5] p-4 shadow-sm text-center">
            <div className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl ${statColors[i]} shadow-sm`}>
              <stat.Icon className="h-5 w-5 text-white" />
            </div>
            <p className="text-xl font-black text-[#065567]">{stat.value}</p>
            <p className="mt-0.5 text-xs font-bold text-[#9BBEC4]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Achievements */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: Medal,      label: "Certificates",   value: "3 earned",          color: "text-[#efc358]", bg: "bg-[#FFF9EC]" },
          { icon: Trophy,     label: "Favorite lesson", value: "Arabic stories",    color: "text-[#10878b]", bg: "bg-[#E6F4F5]" },
          { icon: CalendarDays, label: "Next session",  value: "Tomorrow 4:00 PM", color: "text-[#f26649]", bg: "bg-[#FFF0ED]" },
        ].map((item, i) => (
          <motion.div key={item.label} custom={i + 4} variants={cardVariants} initial="hidden" animate="visible"
            className="flex items-center gap-4 rounded-[20px] bg-white border border-[#E6F4F5] p-4 shadow-sm">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.bg}`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#9BBEC4]">{item.label}</p>
              <p className="mt-0.5 font-black text-[#065567] text-sm">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upcoming sessions */}
      <div>
        <h3 className="mb-3 font-black text-[#065567]">Upcoming sessions</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {upcomingSessions.map((session, i) => {
            const inCal = addedSessions.includes(session.title);
            return (
              <motion.div key={session.title} custom={i + 7} variants={cardVariants} initial="hidden" animate="visible"
                whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-[20px] bg-white border border-[#E6F4F5] p-4 shadow-sm hover:shadow-[0_8px_24px_rgba(6,85,103,0.08)]">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-black text-[#065567] text-sm truncate">{session.title}</p>
                  <span className={`shrink-0 rounded-xl px-2.5 py-1 text-[10px] font-bold ${sessionTypeColors[session.type] ?? "bg-[#E6F4F5] text-[#10878b]"}`}>
                    {session.type}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#4A7D88]">{session.description}</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-[#9BBEC4]" />
                  <span className="text-xs font-bold text-[#9BBEC4]">{session.time}</span>
                </div>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                  onClick={() => toggleCalendar(session.title)}
                  className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-black transition-all ${
                    inCal
                      ? "bg-[#10878b] text-white shadow-[0_3px_10px_rgba(16,135,139,0.3)]"
                      : "bg-[#E6F4F5] text-[#10878b] hover:bg-[#10878b] hover:text-white"
                  }`}>
                  {inCal ? <><Check className="h-3.5 w-3.5" /> Added!</> : <>📅 Add to calendar</>}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Learning summary */}
      <motion.div custom={10} variants={cardVariants} initial="hidden" animate="visible"
        className="rounded-[22px] bg-white border border-[#E6F4F5] p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-[#065567]">My learning summary</h3>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate?.("learn")}
            className="rounded-xl bg-[#E6F4F5] px-3 py-1.5 text-xs font-bold text-[#10878b]">
            View lessons →
          </motion.button>
        </div>
        <div className="space-y-4">
          <KidProgressBar value={78} label="Arabic Learning" color="bg-[#10878b]" />
          <KidProgressBar value={54} label="Quran Learning"  color="bg-[#efc358]" />
          <KidProgressBar value={92} label="Islamic Values"  color="bg-[#f26649]" />
        </div>
      </motion.div>

      {/* ── Edit Profile Modal ── */}
      <KidModal open={editOpen} onClose={() => setEditOpen(false)} title="✏️ Edit my profile">
        <div className="space-y-5">
          {/* Avatar picker */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#4A7D88] mb-2">Choose your avatar</p>
            <div className="grid grid-cols-4 gap-2">
              {/* Letter avatar */}
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                onClick={() => setEditAvatar(0)}
                className={`flex h-14 w-full items-center justify-center rounded-2xl text-xl font-black transition-all ${
                  editAvatar === 0 ? "bg-[#10878b] text-white shadow-[0_4px_12px_rgba(16,135,139,0.35)] ring-2 ring-[#10878b]" : "bg-[#E6F4F5] text-[#065567]"
                }`}>
                {displayInitial}
              </motion.button>
              {avatarEmojis.map((em, ei) => (
                <motion.button key={ei} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                  onClick={() => setEditAvatar(ei + 1)}
                  className={`flex h-14 w-full items-center justify-center rounded-2xl text-2xl transition-all ${
                    editAvatar === ei + 1 ? "bg-[#EFF9FA] ring-2 ring-[#10878b]" : "bg-[#F8FAFB]"
                  }`}>
                  {em}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-[#4A7D88]">Your name</label>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="mt-2 w-full rounded-2xl border-2 border-[#E6F4F5] bg-[#F8FAFB] px-4 py-3 text-sm font-bold text-[#065567] placeholder:text-[#9BBEC4] outline-none focus:border-[#10878b] transition-colors"
              placeholder="Your name"
            />
          </div>

          {/* Age */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-[#4A7D88]">Your age</label>
            <div className="mt-2 flex gap-2">
              {[5, 6, 7, 8, 9, 10, 11, 12].map((age) => (
                <motion.button key={age} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                  onClick={() => setEditAge(String(age))}
                  className={`flex h-10 flex-1 items-center justify-center rounded-xl text-sm font-black transition-all ${
                    editAge === String(age) ? "bg-[#10878b] text-white shadow-[0_3px_8px_rgba(16,135,139,0.3)]" : "bg-[#E6F4F5] text-[#065567]"
                  }`}>
                  {age}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => setEditOpen(false)}
              className="flex-1 rounded-2xl bg-[#E6F4F5] py-3 font-bold text-[#065567]">
              Cancel
            </motion.button>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={handleSaveProfile}
              className="flex-1 rounded-2xl bg-[#10878b] py-3 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]">
              Save changes ✅
            </motion.button>
          </div>
        </div>
      </KidModal>
    </div>
  );
};

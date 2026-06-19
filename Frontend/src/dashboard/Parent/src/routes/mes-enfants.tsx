import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiteLayout,
  PageHero,
  Section,
} from "../components/qabas/SiteLayout";
import {
  QButton,
} from "../components/qabas/ui";
import { children as mockChildren } from "../lib/qabas-mock";
import {
  Award,
  BookOpen,
  Activity,
  User2,
  UserPlus,
  X,
  ChevronRight,
  Edit3,
  Trash2,
  CheckCircle2,
  TrendingUp,
  FileText,
  Star,
  Medal,
  ChevronDown,
} from "lucide-react";

type Child = {
  id: string;
  name: string;
  age: number;
  program: string;
  avatar: string;
  progress: number;
  lastActivity: string;
};

const PROGRAMS = ["Baraem Qabas", "Road Qabas"];
const AVATARS = ["🌟", "🚀", "📚", "🎯", "🦋", "🌙", "⭐", "🎨"];

// ─── helpers ─────────────────────────────────────────────────────────────────
function getProgressColor(p: number) {
  return p >= 70 ? "#10878B" : p >= 50 ? "#E7B84C" : "#F26649";
}
function getAvatarBg(p: number) {
  return p >= 70 ? "#CFE7E8" : p >= 50 ? "#FFF3D8" : "#FFE4DC";
}
function deriveStats(c: Child) {
  const lessons     = (c as any).lessons      ?? Math.max(4, Math.floor(c.progress / 4));
  const homeworks   = (c as any).homeworks    ?? Math.max(2, Math.floor(c.progress / 5));
  const quizzes     = (c as any).quizzes      ?? Math.max(1, Math.floor(c.progress / 10));
  const badges      = (c as any).badges       ?? Math.floor(c.progress / 20);
  const certificates = (c as any).certificates ?? (c.progress > 80 ? 1 : 0);
  return { lessons, homeworks, quizzes, badges, certificates };
}

// ─── Stat detail data ─────────────────────────────────────────────────────────
function makeStatItems(key: string, count: number, child: Child) {
  const color = getProgressColor(child.progress);
  const topics = ["Introduction", "Core Concepts", "Deep Dive", "Practice", "Review", "Advanced", "Final", "Bonus"];
  return Array.from({ length: count }, (_, i) => ({
    title: `${key} ${i + 1}: ${topics[i % topics.length]}`,
    date: `${2 + i} days ago`,
    score: Math.min(100, 60 + Math.round(Math.random() * 40)),
    color,
  }));
}

// ─── Overlay backdrop ────────────────────────────────────────────────────────
function Backdrop({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-40"
      style={{ backgroundColor: "rgba(11,60,73,0.45)", backdropFilter: "blur(2px)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    />
  );
}

// ─── Stat Detail Drawer ───────────────────────────────────────────────────────
function StatDrawer({
  statKey,
  items,
  child,
  onClose,
}: {
  statKey: string;
  items: ReturnType<typeof makeStatItems>;
  child: Child;
  onClose: () => void;
}) {
  const color = getProgressColor(child.progress);
  const icons: Record<string, React.ReactNode> = {
    Lessons: <BookOpen size={18} />, Homework: <FileText size={18} />,
    Quizzes: <Activity size={18} />, Badges: <Star size={18} />, Certificates: <Medal size={18} />,
  };
  return (
    <AnimatePresence>
      <Backdrop onClose={onClose} />
      <motion.div
        className="fixed right-0 top-0 h-full z-50 w-full max-w-[420px] flex flex-col"
        style={{ backgroundColor: "#F7FBFC" }}
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      >
        {/* header */}
        <div className="flex items-center justify-between px-7 py-6" style={{ backgroundColor: "#CFE7E8" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: color, color: "#fff" }}>
              {icons[statKey]}
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#4A7680]" style={{ fontFamily: "Nunito" }}>{child.name}</p>
              <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "22px", color: "#0B3C49" }}>{statKey}</h2>
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/60 transition">
            <X size={18} color="#0B3C49" />
          </button>
        </div>

        {/* summary pill */}
        <div className="px-7 pt-5 pb-2">
          <div className="flex items-center gap-2 px-4 py-3 rounded-2xl" style={{ backgroundColor: `${color}18` }}>
            <span style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "28px", color }}>{items.length}</span>
            <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "14px", color: "#4A7680" }}>
              {statKey} completed · {Math.round((items.length / Math.max(items.length + 2, 1)) * 100)}% of track
            </span>
          </div>
        </div>

        {/* list */}
        <div className="flex-1 overflow-y-auto px-7 py-4 flex flex-col gap-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between px-5 py-4 rounded-2xl"
              style={{ backgroundColor: "#fff", border: "1.5px solid #E4EEEE" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-black" style={{ backgroundColor: `${color}20`, color }}>
                  {i + 1}
                </div>
                <div>
                  <p style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: "13px", color: "#0B3C49" }}>{item.title}</p>
                  <p style={{ fontFamily: "Nunito", fontWeight: 600, fontSize: "11px", color: "#8A9AA4" }}>{item.date}</p>
                </div>
              </div>
              {(statKey === "Lessons" || statKey === "Quizzes") && (
                <div className="text-right">
                  <span style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "14px", color }}>{item.score}%</span>
                </div>
              )}
              {(statKey === "Badges" || statKey === "Certificates") && (
                <CheckCircle2 size={18} color={color} />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── View Profile Modal ───────────────────────────────────────────────────────
function ProfileModal({
  child,
  onClose,
  onSave,
  onDelete,
}: {
  child: Child;
  onClose: () => void;
  onSave: (updated: Child) => void;
  onDelete: (id: string) => void;
}) {
  const [name, setName] = useState(child.name);
  const [age, setAge]   = useState(String(child.age));
  const [program, setProgram] = useState(child.program);
  const [avatar, setAvatar]   = useState(child.avatar);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isDirty = name !== child.name || age !== String(child.age) || program !== child.program || avatar !== child.avatar;

  const handleSave = () => {
    onSave({ ...child, name, age: Number(age), program, avatar });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <Backdrop onClose={onClose} />
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="relative w-full max-w-[500px] rounded-[32px] overflow-hidden" style={{ backgroundColor: "#F7FBFC" }}>
          {/* header */}
          <div className="px-8 py-6 flex items-center justify-between" style={{ background: "linear-gradient(135deg, #10878B, #0B6870)" }}>
            <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "22px", color: "#fff" }}>Child Profile</h2>
            <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition">
              <X size={18} color="#fff" />
            </button>
          </div>

          <div className="px-8 py-6 flex flex-col gap-5">
            {/* avatar */}
            <div>
              <label style={labelStyle}>Avatar</label>
              <div className="flex flex-wrap gap-3 mt-2">
                {AVATARS.map((a) => (
                  <button key={a} onClick={() => setAvatar(a)}
                    className="w-12 h-12 rounded-[14px] text-[22px] flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: avatar === a ? "#CFE7E8" : "#EAF4F5",
                      border: avatar === a ? "2px solid #10878B" : "2px solid transparent",
                      transform: avatar === a ? "scale(1.1)" : "scale(1)",
                    }}
                  >{a}</button>
                ))}
              </div>
            </div>

            <div>
              <label style={labelStyle}>Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
            </div>

            <div>
              <label style={labelStyle}>Age</label>
              <input type="number" min={3} max={18} value={age} onChange={(e) => setAge(e.target.value)} style={inputStyle} />
            </div>

            <div>
              <label style={labelStyle}>Program</label>
              <div className="flex flex-col gap-2 mt-1">
                {PROGRAMS.map((p) => (
                  <button key={p} onClick={() => setProgram(p)}
                    className="w-full text-left px-5 py-3 rounded-2xl transition-all"
                    style={{
                      fontFamily: "Nunito", fontWeight: 700, fontSize: "14px",
                      backgroundColor: program === p ? "#CFE7E8" : "#EAF4F5",
                      color: program === p ? "#0B3C49" : "#4A7680",
                      border: program === p ? "2px solid #10878B" : "2px solid transparent",
                    }}
                  >{p}</button>
                ))}
              </div>
            </div>
          </div>

          {/* footer */}
          <div className="flex gap-3 px-8 py-5 border-t" style={{ borderColor: "#D7E8EA" }}>
            <button
              onClick={() => setConfirmDelete(true)}
              className="h-12 w-12 rounded-2xl flex items-center justify-center transition hover:bg-[#FFE4DC]"
              style={{ backgroundColor: "#FFF1ED" }}
            >
              <Trash2 size={16} color="#F26649" />
            </button>

            <button
              onClick={handleSave}
              disabled={!isDirty}
              className="flex-1 h-12 rounded-2xl font-black text-[14px] flex items-center justify-center gap-2 transition"
              style={{
                fontFamily: "Nunito",
                backgroundColor: isDirty ? "#10878B" : "#D7E8EA",
                color: isDirty ? "#fff" : "#9AAFB5",
                border: "none",
              }}
            >
              <AnimatePresence mode="wait">
                {saved ? (
                  <motion.span key="saved" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> Saved!
                  </motion.span>
                ) : (
                  <motion.span key="save" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {isDirty ? "Save Changes" : "No Changes"}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* delete confirm */}
          <AnimatePresence>
            {confirmDelete && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center p-8 rounded-[32px]"
                style={{ backgroundColor: "rgba(247,251,252,0.97)" }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              >
                <div className="text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: "#FFE4DC" }}>
                    <Trash2 size={28} color="#F26649" />
                  </div>
                  <p style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "18px", color: "#0B3C49" }}>Remove {child.name}?</p>
                  <p style={{ fontFamily: "Nunito", fontSize: "13px", color: "#7A8A95" }}>This action cannot be undone.</p>
                  <div className="flex gap-3 w-full">
                    <button onClick={() => setConfirmDelete(false)}
                      className="flex-1 h-11 rounded-2xl font-black text-[14px]"
                      style={{ fontFamily: "Nunito", backgroundColor: "#EAF4F5", color: "#0B3C49", border: "none" }}
                    >Cancel</button>
                    <button onClick={() => { onDelete(child.id); onClose(); }}
                      className="flex-1 h-11 rounded-2xl font-black text-[14px]"
                      style={{ fontFamily: "Nunito", backgroundColor: "#F26649", color: "#fff", border: "none" }}
                    >Delete</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

// ─── Details Modal ────────────────────────────────────────────────────────────
function DetailsModal({ child, onClose }: { child: Child; onClose: () => void }) {
  const stats = deriveStats(child);
  const color = getProgressColor(child.progress);
  const total = stats.lessons + stats.homeworks + stats.quizzes + stats.badges + stats.certificates;
  const items = [
    { key: "Lessons", value: stats.lessons, icon: <BookOpen size={16} />, bg: "#EAF9F9" },
    { key: "Homework", value: stats.homeworks, icon: <FileText size={16} />, bg: "#FFF8E8" },
    { key: "Quizzes", value: stats.quizzes, icon: <Activity size={16} />, bg: "#FFF1ED" },
    { key: "Badges", value: stats.badges, icon: <Star size={16} />, bg: "#F5F0FF" },
    { key: "Certificates", value: stats.certificates, icon: <Medal size={16} />, bg: "#EAFAF5" },
  ];

  return (
    <>
      <Backdrop onClose={onClose} />
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="relative w-full max-w-[540px] rounded-[32px] overflow-hidden"
          style={{ backgroundColor: "#F7FBFC" }}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          {/* header */}
          <div className="px-8 py-6 flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${color}, ${color}AA)` }}>
            <div>
              <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "rgba(255,255,255,0.75)" }}>Detailed Progress</p>
              <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "22px", color: "#fff" }}>{child.name}</h2>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition">
              <X size={18} color="#fff" />
            </button>
          </div>

          <div className="px-8 py-6 flex flex-col gap-5">
            {/* overall */}
            <div>
              <div className="flex justify-between mb-2">
                <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "#6D7E88" }}>Overall Progress</span>
                <span style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "13px", color }}>{child.progress}%</span>
              </div>
              <div className="h-3 rounded-full bg-[#E4EEEE] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${color}, ${color}BB)` }}
                  initial={{ width: 0 }} animate={{ width: `${child.progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* stat breakdown */}
            <div className="grid grid-cols-1 gap-3">
              {items.map((item, i) => {
                const pct = Math.round((item.value / Math.max(total, 1)) * 100);
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4 px-5 py-4 rounded-2xl"
                    style={{ backgroundColor: item.bg }}
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}25`, color }}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: "13px", color: "#0B3C49" }}>{item.key}</span>
                        <span style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "13px", color }}>{item.value} <span style={{ color: "#9AAFB5", fontWeight: 600 }}>({pct}%)</span></span>
                      </div>
                      <div className="h-[6px] rounded-full bg-white/70 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                          initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* last activity */}
            <div className="px-5 py-4 rounded-2xl" style={{ backgroundColor: "#EAF4F5" }}>
              <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "12px", color: "#4A7680" }}>Last Activity</p>
              <p style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: "14px", color: "#0B3C49" }}>{child.lastActivity}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

// ─── Add Child Modal ──────────────────────────────────────────────────────────
function AddChildModal({ onClose, onAdd }: { onClose: () => void; onAdd: (child: Child) => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [age, setAge]   = useState("");
  const [program, setProgram] = useState("");
  const [avatar, setAvatar]   = useState(AVATARS[0]);
  const [error, setError]     = useState("");

  const handleNext = () => {
    if (!name.trim() || !age) { setError("Please fill in all fields."); return; }
    setError(""); setStep(2);
  };
  const handleSubmit = () => {
    if (!program) { setError("Please select a program."); return; }
    onAdd({ id: Date.now().toString(), name: name.trim(), age: Number(age), program, avatar, progress: 0, lastActivity: "No sessions yet" });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(11,60,73,0.45)", backdropFilter: "blur(2px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="relative w-full max-w-[520px] mx-4 rounded-[32px] overflow-hidden"
        style={{ backgroundColor: "#F7FBFC" }}
        initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6" style={{ backgroundColor: "#CFE7E8" }}>
          <div className="relative inline-flex items-center">
            <div className="absolute top-[-22px] left-[-16px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[4px]  h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[10px] top-[1px]  h-[10px] w-[2px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "26px", color: "#0B3C49", margin: 0 }}>Add a Child</h2>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/60 transition">
            <X size={18} color="#0B3C49" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 px-8 pt-6 pb-2">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-black transition-all"
                style={{ backgroundColor: step >= s ? "#10878B" : "#D7E8EA", color: step >= s ? "#fff" : "#6D8A90", fontFamily: "Nunito" }}>
                {s}
              </div>
              <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: step >= s ? "#10878B" : "#9AAFB5" }}>
                {s === 1 ? "Child info" : "Choose program"}
              </span>
              {s < 2 && <ChevronRight size={14} color={step > s ? "#10878B" : "#C5D8DA"} />}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="px-8 py-6 flex flex-col gap-5">
          {error && (
            <p className="text-[13px] font-bold rounded-2xl px-4 py-3"
              style={{ fontFamily: "Nunito", color: "#D95E42", backgroundColor: "#FFF1ED" }}>
              {error}
            </p>
          )}

          {step === 1 && (
            <>
              <div>
                <label style={labelStyle}>Choose an avatar</label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {AVATARS.map((a) => (
                    <button key={a} onClick={() => setAvatar(a)}
                      className="w-12 h-12 rounded-[14px] text-[22px] flex items-center justify-center transition-all"
                      style={{
                        backgroundColor: avatar === a ? "#CFE7E8" : "#EAF4F5",
                        border: avatar === a ? "2px solid #10878B" : "2px solid transparent",
                        transform: avatar === a ? "scale(1.1)" : "scale(1)",
                      }}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={labelStyle}>Full name</label>
                <input type="text" placeholder="e.g. Lina" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Age</label>
                <input type="number" placeholder="e.g. 8" min={3} max={18} value={age} onChange={(e) => setAge(e.target.value)} style={inputStyle} />
              </div>
            </>
          )}

          {step === 2 && (
            <div>
              <label style={labelStyle}>Select a program</label>
              <div className="flex flex-col gap-3 mt-2">
                {PROGRAMS.map((p) => (
                  <button key={p} onClick={() => setProgram(p)}
                    className="w-full text-left px-5 py-4 rounded-2xl transition-all"
                    style={{
                      fontFamily: "Nunito", fontWeight: 700, fontSize: "15px",
                      backgroundColor: program === p ? "#CFE7E8" : "#EAF4F5",
                      color: program === p ? "#0B3C49" : "#4A7680",
                      border: program === p ? "2px solid #10878B" : "2px solid transparent",
                    }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-8 py-6 border-t" style={{ borderColor: "#D7E8EA" }}>
          {step === 2 && (
            <motion.button
              onClick={() => { setStep(1); setError(""); }}
              whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex-1 h-12 rounded-full font-extrabold text-[13px] transition"
              style={{
                fontFamily: "Nunito", fontWeight: 800, fontSize: "13px",
                backgroundColor: "transparent", color: "#065567",
                border: "2px solid #0B3C49", cursor: "pointer",
              }}
            >
              ← Back
            </motion.button>
          )}
          <motion.button
            onClick={step === 1 ? handleNext : handleSubmit}
            whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex-1 h-12 rounded-full font-extrabold text-[13px]"
            style={{
              fontFamily: "Nunito", fontWeight: 800, fontSize: "13px",
              backgroundColor: "#10878B", color: "#fff",
              border: "none", cursor: "pointer",
            }}
          >
            {step === 1 ? "Next →" : "Add Child ✓"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const labelStyle: React.CSSProperties = {
  fontFamily: "Nunito", fontWeight: 800, fontSize: "13px", color: "#4A7680", display: "block", marginBottom: "6px",
};
const inputStyle: React.CSSProperties = {
  fontFamily: "Nunito", fontWeight: 700, fontSize: "15px", color: "#0B3C49",
  backgroundColor: "#EAF4F5", border: "2px solid transparent", borderRadius: "14px",
  padding: "12px 16px", width: "100%", outline: "none",
};

// ─── ModernStat ───────────────────────────────────────────────────────────────
function ModernStat({
  icon, label, value, onClick,
}: {
  icon: React.ReactNode; label: string; value: number; onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="px-4 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#E8F0F0] flex items-center gap-3 shadow-[0_4px_14px_rgba(0,0,0,0.03)] cursor-pointer"
    >
      <div className="text-[#10878B]">{icon}</div>
      <div>
        <p className="text-[11px] text-[#8A9AA4]">{label}</p>
        <p className="font-bold text-[#0A5675]">{value}</p>
      </div>
      <ChevronRight size={12} color="#C5D8DA" />
    </motion.button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MesEnfants() {
  const [childList, setChildList] = useState<Child[]>(
    mockChildren.map((c) => ({
      id: c.id, name: c.name, age: c.age, program: c.program,
      avatar: c.avatar, progress: c.progress, lastActivity: c.lastActivity,
    }))
  );
  const [showModal, setShowModal]     = useState(false);
  const [profileChild, setProfileChild] = useState<Child | null>(null);
  const [detailsChild, setDetailsChild] = useState<Child | null>(null);
  const [statDrawer, setStatDrawer]   = useState<{ child: Child; key: string } | null>(null);
  const childrenRef = useRef<HTMLDivElement>(null);

  const handleAdd    = (child: Child) => setChildList((p) => [...p, child]);
  const handleSave   = (updated: Child) => setChildList((p) => p.map((c) => c.id === updated.id ? updated : c));
  const handleDelete = (id: string) => setChildList((p) => p.filter((c) => c.id !== id));

  return (
    <SiteLayout>
      <AnimatePresence>
        {showModal && (
          <AddChildModal onClose={() => setShowModal(false)} onAdd={handleAdd} />
        )}
        {profileChild && (
          <ProfileModal
            child={profileChild}
            onClose={() => setProfileChild(null)}
            onSave={(u) => { handleSave(u); setProfileChild(u); }}
            onDelete={handleDelete}
          />
        )}
        {detailsChild && (
          <DetailsModal child={detailsChild} onClose={() => setDetailsChild(null)} />
        )}
        {statDrawer && (
          <StatDrawer
            key={`${statDrawer.child.id}-${statDrawer.key}`}
            statKey={statDrawer.key}
            items={makeStatItems(statDrawer.key, deriveStats(statDrawer.child)[statDrawer.key.toLowerCase() as keyof ReturnType<typeof deriveStats>], statDrawer.child)}
            child={statDrawer.child}
            onClose={() => setStatDrawer(null)}
          />
        )}
      </AnimatePresence>

      <PageHero
        eyebrow={undefined}
        title={undefined}
        subtitle={undefined}
      >
        <div
          className="flex flex-col items-center justify-center text-center w-full gap-4"
          style={{ backgroundColor: "#CFE7E8", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}
        >
          {/* Title */}
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute top-[-7px] left-[-18px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[12px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[3px]  h-[12px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[12px] top-[0px]  h-[12px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h1 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "64px", lineHeight: "100%", color: "#0B3C49", margin: 0, marginTop: 3 }}>
              My Children
            </h1>
          </div>

          <p style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: "28px", lineHeight: "100%", color: "#0B3C49", marginTop: "8px", marginBottom: "0px" }}>
            Track each child's progress and upcoming sessions
          </p>

          {/* Buttons — NEW STYLING */}
          <div className="flex flex-wrap gap-4 mt-6 justify-center items-center">
            {/* Add a Child — solid teal, rounded, Nunito ExtraBold 13 white */}
            <motion.button
  onClick={() => setShowModal(true)}
  whileHover={{ scale: 1.04, y: -2 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="flex items-center gap-2 rounded-full hover:opacity-90 transition"
  style={{
    fontFamily: "Nunito",
    fontWeight: 700,
    fontSize: "19px",
    color: "#ffffff",
    backgroundColor: "#EFC358",
    border: "none",
    cursor: "pointer",
    paddingLeft: "40px",
    paddingRight: "40px",
    paddingTop: "16px",
    paddingBottom: "16px",
  }}
>
  <UserPlus size={20} color="#fff" />
  Add a Child
</motion.button>

            

            {/* View Progress — transparent with stroke #0B3C49, text #065567 */}
            <motion.button
              onClick={() => childrenRef.current?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center gap-2 px-6 py-3 rounded-full"
              style={{
                fontFamily: "Nunito", fontWeight: 800, fontSize: "13px",
                color: "#065567", backgroundColor: "transparent",
                border: "2px solid #0B3C49", cursor: "pointer",
              }}
            >
              <TrendingUp size={15} />
              View Progress
            </motion.button>
          </div>
        </div>
      </PageHero>

      <Section>
        <div ref={childrenRef} className="flex flex-col gap-5">
          {childList.map((c) => {
            const stats = deriveStats(c);
            const color = getProgressColor(c.progress);
            const avatarBg = getAvatarBg(c.progress);
            const hasAlert = c.progress < 50;

            return (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(16,135,139,0.16)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-[34px] border border-white/60 bg-gradient-to-br from-white via-[#F9FCFC] to-[#EEF7F7] p-6 lg:p-7 shadow-[0_12px_40px_rgba(16,135,139,0.08)] flex flex-col lg:flex-row gap-7"
              >
                <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at top right, ${color}25, transparent 40%)` }} />

                {/* Left */}
                <div className="flex-1 relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-[70px] h-[70px] rounded-[24px] flex items-center justify-center text-[28px] shadow-sm" style={{ backgroundColor: avatarBg }}>
                      {c.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black text-[24px] text-[#0A5675]" style={{ fontFamily: "Nunito" }}>{c.name}</h3>
                      <p className="text-[14px] text-[#7A8A95]" style={{ fontFamily: "Nunito" }}>{c.age} years • {c.program}</p>
                    </div>
                    <div className="px-4 h-[40px] rounded-full flex items-center gap-2 text-[13px] font-bold" style={{ backgroundColor: `${color}18`, color, fontFamily: "Nunito" }}>
                      <Activity size={14} />{c.progress}%
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="flex justify-between mb-2">
                      <span className="text-[13px] text-[#6D7E88]" style={{ fontFamily: "Nunito" }}>Learning Progress</span>
                      <span className="font-bold" style={{ color, fontFamily: "Nunito" }}>{c.progress}%</span>
                    </div>
                    <div className="h-[10px] rounded-full bg-[#E4EEEE] overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c.progress}%`, background: `linear-gradient(90deg, ${color}, ${color}CC)` }} />
                    </div>
                  </div>

                  <p className="text-[14px] text-[#6F7E87] mb-6" style={{ fontFamily: "Nunito" }}>{c.lastActivity}</p>

                  <div className="flex flex-wrap gap-3">
                    {[
                      { key: "Lessons",      icon: <BookOpen size={14} />,  value: stats.lessons },
                      { key: "Homework",     icon: <FileText size={14} />,  value: stats.homeworks },
                      { key: "Quizzes",      icon: <Activity size={14} />,  value: stats.quizzes },
                      { key: "Badges",       icon: <Award size={14} />,     value: stats.badges },
                      { key: "Certificates", icon: <User2 size={14} />,     value: stats.certificates },
                    ].map((s) => (
                      <ModernStat
                        key={s.key}
                        icon={s.icon}
                        label={s.key}
                        value={s.value}
                        onClick={() => setStatDrawer({ child: c, key: s.key })}
                      />
                    ))}
                  </div>
                </div>

                {/* Right */}
                <div className="relative z-10 lg:w-[240px] flex flex-col justify-between gap-4">
                  <div className={`rounded-[22px] p-4 text-[13px] font-medium ${hasAlert ? "bg-[#FFF1ED] text-[#D95E42]" : "bg-[#EAF9F6] text-[#10878B]"}`}
                    style={{ fontFamily: "Nunito" }}>
                    {hasAlert ? "Needs more consistency this week" : "Excellent engagement and progress"}
                  </div>

                  <div className="flex flex-col gap-3">
                    <motion.button
                      whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      onClick={() => setProfileChild(c)}
                      className="h-[48px] rounded-2xl font-black text-[14px] flex items-center justify-center gap-2"
                      style={{ fontFamily: "Nunito", backgroundColor: "#EAF4F5", color: "#0B3C49", border: "none", cursor: "pointer" }}
                    >
                      <Edit3 size={14} /> View Profile
                    </motion.button>
                    <motion.button
                      whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      onClick={() => setDetailsChild(c)}
                      className="h-[48px] rounded-2xl font-black text-[14px] flex items-center justify-center gap-2"
                      style={{ fontFamily: "Nunito", backgroundColor: "#10878B", color: "#fff", border: "none", cursor: "pointer" }}
                    >
                      <TrendingUp size={14} /> Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>
    </SiteLayout>
  );
}
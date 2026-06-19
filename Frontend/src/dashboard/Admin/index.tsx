import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { StatCard } from "../../components/ui-kit/StatCard";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useRef, useEffect } from "react";
import {
  Users, Wallet, Radio, ShoppingBag, Plus, ShieldAlert, Server,
  CheckCircle2, XCircle, Clock, ArrowUpRight, Mail, X, ChevronDown,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  LineChart, Line, BarChart, Bar, Legend, PieChart, Pie, Cell,
} from "recharts";

// ─── Qabas Design Tokens ──────────────────────────────────────────────────────
const Q = {
  oceanTeal:   "#10878B",
  warmGold:    "#EFC358",
  coralOrange: "#F26649",
  softMint:    "#4BBD97",
  offWhite:    "#F2F7F8",
  paleTeal:    "#D6E8EB",
  mutedTeal:   "#B0C4C8",
  slateTeal:   "#4A6E75",
  deepBlue:    "#0B3C49",
  teal20:      "rgba(16,135,139,0.12)",
  teal40:      "rgba(16,135,139,0.25)",
  gold10:      "rgba(239,195,88,0.12)",
  gold20:      "rgba(239,195,88,0.22)",
  coral10:     "rgba(242,102,73,0.10)",
  mint10:      "rgba(75,189,151,0.12)",
  mint20:      "rgba(75,189,151,0.22)",
};
const R = { sm: "8px", md: "16px", lg: "24px", xl: "40px", full: "9999px" };

// ─── Chart data ───────────────────────────────────────────────────────────────
const revenue = [
  { m: "Jan", rev: 12400, sub: 4200 }, { m: "Feb", rev: 13800, sub: 4800 },
  { m: "Mar", rev: 15200, sub: 5300 }, { m: "Apr", rev: 14100, sub: 5100 },
  { m: "May", rev: 17600, sub: 6100 }, { m: "Jun", rev: 19500, sub: 6900 },
  { m: "Jul", rev: 21000, sub: 7600 }, { m: "Aug", rev: 23400, sub: 8400 },
  { m: "Sep", rev: 25800, sub: 9100 }, { m: "Oct", rev: 27200, sub: 9700 },
  { m: "Nov", rev: 29100, sub: 10300 }, { m: "Dec", rev: 31500, sub: 11200 },
];
const growth = [
  { d: "W1", users: 1200, teachers: 80 }, { d: "W2", users: 1450, teachers: 92 },
  { d: "W3", users: 1680, teachers: 104 }, { d: "W4", users: 1920, teachers: 118 },
  { d: "W5", users: 2240, teachers: 137 }, { d: "W6", users: 2580, teachers: 152 },
  { d: "W7", users: 2890, teachers: 168 }, { d: "W8", users: 3210, teachers: 184 },
];
const sessions = [
  { d: "Mon", live: 18, replay: 42 }, { d: "Tue", live: 22, replay: 48 },
  { d: "Wed", live: 28, replay: 54 }, { d: "Thu", live: 24, replay: 51 },
  { d: "Fri", live: 31, replay: 60 }, { d: "Sat", live: 35, replay: 72 },
  { d: "Sun", live: 19, replay: 38 },
];
const planMix = [
  { name: "Famille",      v: 38 },
  { name: "Road Qabas",   v: 32 },
  { name: "Baraem Qabas", v: 30 },
];
const pieColors = [Q.oceanTeal, Q.warmGold, Q.coralOrange];

// ─── Recent Activity ──────────────────────────────────────────────────────────
const ACTIVITY = [
  { who: "Aïcha Mohamed",  what: "published a new module \"Advanced Tajweed\"",        time: "4 min ago",  dot: Q.softMint },
  { who: "System",         what: "automatic backup completed successfully",             time: "18 min ago", dot: Q.oceanTeal },
  { who: "Omar Khaled",    what: "added Lesson 5 to Arabic Beginners course",           time: "35 min ago", dot: Q.warmGold },
  { who: "Sara Ahmed",     what: "submitted content pending review",                    time: "52 min ago", dot: Q.warmGold },
  { who: "Yousef Ali",     what: "renewed the Family subscription",                     time: "1 hr ago",   dot: Q.softMint },
  { who: "Lina Karim",     what: "reported an inappropriate comment",                   time: "1 hr ago",   dot: Q.coralOrange },
  { who: "Ahmed Mohamed",  what: "added Lesson 5 to Quran Memorisation track",          time: "5 hr ago",   dot: Q.warmGold },
  { who: "Hamza Zidane",   what: "uploaded a new audio — Surah Al-Fatiha recitation",   time: "6 hr ago",   dot: Q.softMint },
  { who: "Nour El-Din",    what: "created a new quiz for Vocabulary Module 12",         time: "7 hr ago",   dot: Q.oceanTeal },
  { who: "Fatima Zahra",   what: "enrolled in the Road Qabas plan",                     time: "8 hr ago",   dot: Q.softMint },
  { who: "Karim Haddad",   what: "flagged a technical issue with the live stream",      time: "9 hr ago",   dot: Q.coralOrange },
  { who: "System",         what: "CDN storage usage crossed 80% threshold",             time: "11 hr ago",  dot: Q.coralOrange },
  { who: "Mariam Saïd",    what: "completed the Tajweed certification assessment",      time: "12 hr ago",  dot: Q.softMint },
  { who: "Bilal Mansour",  what: "added a new worksheet PDF to Lesson 3",               time: "14 hr ago",  dot: Q.warmGold },
  { who: "Rim Bouazza",    what: "joined as a new teacher — account pending approval",  time: "16 hr ago",  dot: Q.mutedTeal },
];

// ─── useInView hook — triggers only once when element enters viewport ──────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Scroll-triggered chart wrappers ─────────────────────────────────────────
function RevenueChart() {
  const { ref, inView } = useInView();
  const tooltipStyle: React.CSSProperties = {
    borderRadius: R.md, border: `1px solid ${Q.paleTeal}`,
    fontFamily: "'Nunito', sans-serif", fontSize: 12, color: Q.deepBlue,
  };
  return (
    <div ref={ref} className="h-72">
      {inView && (
        <ResponsiveContainer>
          <AreaChart data={revenue}>
            <defs>
              <linearGradient id="g-rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={Q.oceanTeal} stopOpacity={0.35} />
                <stop offset="100%" stopColor={Q.oceanTeal} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="g-sub" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={Q.softMint} stopOpacity={0.28} />
                <stop offset="100%" stopColor={Q.softMint} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={Q.paleTeal} vertical={false} />
            <XAxis dataKey="m" stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <YAxis stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="rev" stroke={Q.oceanTeal} strokeWidth={2.5} fill="url(#g-rev)" name="Revenue" isAnimationActive />
            <Area type="monotone" dataKey="sub" stroke={Q.softMint}  strokeWidth={2.5} fill="url(#g-sub)" name="Subscriptions" isAnimationActive />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function EnrollmentChart() {
  const { ref, inView } = useInView();
  const tooltipStyle: React.CSSProperties = {
    borderRadius: R.md, border: `1px solid ${Q.paleTeal}`,
    fontFamily: "'Nunito', sans-serif", fontSize: 12, color: Q.deepBlue,
  };
  return (
    <div ref={ref} className="h-72">
      {inView && (
        <ResponsiveContainer>
          <PieChart>
            <Pie data={planMix} dataKey="v" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={4} isAnimationActive>
              {planMix.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend iconType="circle" wrapperStyle={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 600 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function GrowthChart() {
  const { ref, inView } = useInView();
  const tooltipStyle: React.CSSProperties = {
    borderRadius: R.md, border: `1px solid ${Q.paleTeal}`,
    fontFamily: "'Nunito', sans-serif", fontSize: 12, color: Q.deepBlue,
  };
  return (
    <div ref={ref} className="h-64">
      {inView && (
        <ResponsiveContainer>
          <LineChart data={growth}>
            <CartesianGrid strokeDasharray="3 3" stroke={Q.paleTeal} vertical={false} />
            <XAxis dataKey="d" stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <YAxis stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="users"    stroke={Q.oceanTeal} strokeWidth={2.5} dot={{ r: 3, fill: Q.oceanTeal, strokeWidth: 0 }} name="Users" isAnimationActive />
            <Line type="monotone" dataKey="teachers" stroke={Q.warmGold}  strokeWidth={2.5} dot={{ r: 3, fill: Q.warmGold,  strokeWidth: 0 }} name="Teachers" isAnimationActive />
            <Legend wrapperStyle={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 600 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function SessionsChart() {
  const { ref, inView } = useInView();
  const tooltipStyle: React.CSSProperties = {
    borderRadius: R.md, border: `1px solid ${Q.paleTeal}`,
    fontFamily: "'Nunito', sans-serif", fontSize: 12, color: Q.deepBlue,
  };
  return (
    <div ref={ref} className="h-64">
      {inView && (
        <ResponsiveContainer>
          <BarChart data={sessions} barSize={13}>
            <CartesianGrid strokeDasharray="3 3" stroke={Q.paleTeal} vertical={false} />
            <XAxis dataKey="d" stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <YAxis stroke={Q.mutedTeal} fontSize={12} tickLine={false} axisLine={false} style={{ fontFamily: "'Nunito', sans-serif" }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="live"   fill={Q.oceanTeal} radius={[6, 6, 0, 0]} name="Live" isAnimationActive />
            <Bar dataKey="replay" fill={Q.warmGold}  radius={[6, 6, 0, 0]} name="Replay" isAnimationActive />
            <Legend wrapperStyle={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 600 }} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

// ─── Primitive components ─────────────────────────────────────────────────────
type BtnSize = "xs" | "sm" | "md" | "lg" | "xl";
type BtnVariant = "primary" | "secondary" | "ghost" | "danger";

function QBtn({
  children, size = "md", variant = "primary", onClick, className = "",
  disabled = false, iconLeft, iconRight, type = "button",
}: {
  children: React.ReactNode; size?: BtnSize; variant?: BtnVariant;
  onClick?: () => void; className?: string; disabled?: boolean;
  iconLeft?: React.ReactNode; iconRight?: React.ReactNode; type?: "button" | "submit";
}) {
  const sizes: Record<BtnSize, { px: string; py: string; fontSize: number; gap: string }> = {
    xs: { px: "10px", py: "4px",  fontSize: 11, gap: "4px" },
    sm: { px: "14px", py: "6px",  fontSize: 12, gap: "5px" },
    md: { px: "18px", py: "9px",  fontSize: 13, gap: "6px" },
    lg: { px: "24px", py: "12px", fontSize: 14, gap: "7px" },
    xl: { px: "32px", py: "15px", fontSize: 15, gap: "8px" },
  };
  const s = sizes[size];
  const variants: Record<BtnVariant, React.CSSProperties> = {
    primary:   { background: disabled ? Q.paleTeal     : Q.oceanTeal,  color: disabled ? Q.mutedTeal : "#fff" },
    secondary: { background: disabled ? Q.offWhite     : Q.teal20,     color: disabled ? Q.mutedTeal : Q.oceanTeal, border: `1.5px solid ${disabled ? Q.paleTeal : Q.oceanTeal}` },
    ghost:     { background: "transparent", color: disabled ? Q.mutedTeal : Q.oceanTeal },
    danger:    { background: disabled ? "#fde8e3" : Q.coralOrange, color: disabled ? "#f0a890" : "#fff" },
  };
  return (
    <motion.button
      type={type}
      whileHover={disabled ? {} : { scale: 1.03, filter: "brightness(1.07)" }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      disabled={disabled}
      onClick={onClick}
      style={{
        borderRadius: R.full, padding: `${s.py} ${s.px}`, fontSize: s.fontSize, gap: s.gap,
        fontFamily: "'Nunito', sans-serif", fontWeight: 700,
        display: "inline-flex", alignItems: "center",
        cursor: disabled ? "not-allowed" : "pointer", border: "none",
        ...variants[variant],
      }}
      className={className}
    >
      {iconLeft}{children}{iconRight}
    </motion.button>
  );
}

function QChip({ children, color = Q.oceanTeal, bg = Q.teal20 }: {
  children: React.ReactNode; color?: string; bg?: string;
}) {
  return (
    <span style={{ borderRadius: R.sm, background: bg, color, fontSize: 11, fontWeight: 700, padding: "3px 9px", fontFamily: "'Nunito', sans-serif" }}>
      {children}
    </span>
  );
}

function QCard({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.015, y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ borderRadius: R.lg, border: `1px solid ${Q.paleTeal}`, background: "var(--card)", ...style }}
      className={`p-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800, color: Q.deepBlue, marginBottom: 16 }}>
      {children}
    </h2>
  );
}

function ClickableStatCard({ children, to }: { children: React.ReactNode; to: string }) {
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => navigate(to)}
      className="cursor-pointer"
    >
      {children}
    </motion.div>
  );
}

// ─── Modal base ───────────────────────────────────────────────────────────────
function QModal({ open, onClose, title, children }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(11,60,73,0.45)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: R.lg, width: "100%", maxWidth: 460, boxShadow: "0 8px 40px rgba(11,60,73,0.18)", padding: "28px 28px 24px", fontFamily: "'Nunito', sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: Q.deepBlue }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: Q.mutedTeal, display: "flex" }}>
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function QLabel({ children }: { children: React.ReactNode }) {
  return <label style={{ fontSize: 12, fontWeight: 700, color: Q.slateTeal, marginBottom: 5, display: "block" }}>{children}</label>;
}
function QInput({ placeholder, type = "text", id }: { placeholder?: string; type?: string; id?: string }) {
  return (
    <input id={id} type={type} placeholder={placeholder} style={{ width: "100%", borderRadius: R.md, border: `1.5px solid ${Q.paleTeal}`, padding: "10px 14px", fontSize: 13, fontFamily: "'Nunito', sans-serif", color: Q.deepBlue, outline: "none", boxSizing: "border-box", background: Q.offWhite }} />
  );
}
function QSelect({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div style={{ position: "relative" }}>
      <select id={id} style={{ width: "100%", borderRadius: R.md, border: `1.5px solid ${Q.paleTeal}`, padding: "10px 36px 10px 14px", fontSize: 13, fontFamily: "'Nunito', sans-serif", color: Q.deepBlue, background: Q.offWhite, appearance: "none", cursor: "pointer", outline: "none" }}>
        {children}
      </select>
      <ChevronDown className="h-4 w-4" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: Q.mutedTeal, pointerEvents: "none" }} />
    </div>
  );
}
function QTextarea({ id, placeholder, rows = 3 }: { id?: string; placeholder?: string; rows?: number }) {
  return (
    <textarea id={id} placeholder={placeholder} rows={rows} style={{ width: "100%", borderRadius: R.md, border: `1.5px solid ${Q.paleTeal}`, padding: "10px 14px", fontSize: 13, fontFamily: "'Nunito', sans-serif", color: Q.deepBlue, outline: "none", boxSizing: "border-box", background: Q.offWhite, resize: "vertical" }} />
  );
}
function QErrorMsg({ id }: { id: string }) {
  return <p id={id} style={{ display: "none", fontSize: 12, fontWeight: 600, color: Q.coralOrange, marginTop: 6 }}>Please fill in all required fields.</p>;
}

function fakeSubmit(btnId: string, loadingText: string, doneText: string, onDone: () => void) {
  const btn = document.getElementById(btnId) as HTMLButtonElement | null;
  if (!btn) return;
  btn.textContent = loadingText; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = doneText;
    setTimeout(() => { btn.textContent = doneText.replace("✓ ", ""); btn.disabled = false; onDone(); }, 800);
  }, 1000);
}

// ─── Modals ───────────────────────────────────────────────────────────────────
function AddUserModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const handleSubmit = () => {
    const name = (document.getElementById("au-name") as HTMLInputElement)?.value.trim();
    const email = (document.getElementById("au-email") as HTMLInputElement)?.value.trim();
    const err = document.getElementById("au-error");
    if (!name || !email) { if (err) err.style.display = "block"; return; }
    if (err) err.style.display = "none";
    fakeSubmit("au-submit", "Creating...", "✓ Created", () => {
      (document.getElementById("au-name") as HTMLInputElement).value = "";
      (document.getElementById("au-email") as HTMLInputElement).value = "";
      onClose();
    });
  };
  return (
    <QModal open={open} onClose={onClose} title="Add a user">
      <div style={{ display: "grid", gap: 14 }}>
        <div><QLabel>Full name</QLabel><QInput id="au-name" placeholder="Aïcha Mohamed" /></div>
        <div><QLabel>Email</QLabel><QInput id="au-email" type="email" placeholder="user@qabas.io" /></div>
        <div><QLabel>Role</QLabel><QSelect id="au-role"><option>Teacher</option><option>Parent</option><option>Student</option></QSelect></div>
      </div>
      <QErrorMsg id="au-error" />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
        <QBtn size="sm" variant="ghost" onClick={onClose}>Cancel</QBtn>
        <button id="au-submit" onClick={handleSubmit} style={{ borderRadius: R.full, padding: "8px 20px", fontSize: 13, fontFamily: "'Nunito', sans-serif", fontWeight: 700, background: Q.oceanTeal, color: "#fff", border: "none", cursor: "pointer" }}>Create</button>
      </div>
    </QModal>
  );
}

function CreateProgramModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const handleSubmit = () => {
    const title = (document.getElementById("cp-title") as HTMLInputElement)?.value.trim();
    const err = document.getElementById("cp-error");
    if (!title) { if (err) err.style.display = "block"; return; }
    if (err) err.style.display = "none";
    fakeSubmit("cp-submit", "Creating...", "✓ Created", () => {
      (document.getElementById("cp-title") as HTMLInputElement).value = "";
      (document.getElementById("cp-desc") as HTMLTextAreaElement).value = "";
      onClose();
    });
  };
  return (
    <QModal open={open} onClose={onClose} title="Create a program">
      <div style={{ display: "grid", gap: 14 }}>
        <div><QLabel>Program title</QLabel><QInput id="cp-title" placeholder="e.g. Tajweed for Beginners" /></div>
        <div><QLabel>Category</QLabel><QSelect id="cp-category"><option>Quran</option><option>Arabic Language</option><option>Islamic Studies</option><option>Early Childhood</option></QSelect></div>
        <div><QLabel>Assigned teacher</QLabel><QSelect id="cp-teacher"><option>Aïcha Mohamed</option><option>Omar Khaled</option><option>Sara Ahmed</option></QSelect></div>
        <div><QLabel>Description</QLabel><QTextarea id="cp-desc" placeholder="Brief description of the program content and goals…" /></div>
      </div>
      <QErrorMsg id="cp-error" />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
        <QBtn size="sm" variant="ghost" onClick={onClose}>Cancel</QBtn>
        <button id="cp-submit" onClick={handleSubmit} style={{ borderRadius: R.full, padding: "8px 20px", fontSize: 13, fontFamily: "'Nunito', sans-serif", fontWeight: 700, background: Q.oceanTeal, color: "#fff", border: "none", cursor: "pointer" }}>Create</button>
      </div>
    </QModal>
  );
}

function NewSessionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const handleSubmit = () => {
    const title = (document.getElementById("ns-title") as HTMLInputElement)?.value.trim();
    const date  = (document.getElementById("ns-date")  as HTMLInputElement)?.value.trim();
    const err = document.getElementById("ns-error");
    if (!title || !date) { if (err) err.style.display = "block"; return; }
    if (err) err.style.display = "none";
    fakeSubmit("ns-submit", "Scheduling...", "✓ Scheduled", () => {
      (document.getElementById("ns-title") as HTMLInputElement).value = "";
      (document.getElementById("ns-date")  as HTMLInputElement).value = "";
      onClose();
    });
  };
  return (
    <QModal open={open} onClose={onClose} title="Schedule a live session">
      <div style={{ display: "grid", gap: 14 }}>
        <div><QLabel>Session title</QLabel><QInput id="ns-title" placeholder="e.g. Live Quran Revision — Group A" /></div>
        <div><QLabel>Program</QLabel><QSelect id="ns-program"><option>Tajweed for Beginners</option><option>Arabic Vocabulary</option><option>Quran Memorisation</option></QSelect></div>
        <div><QLabel>Host teacher</QLabel><QSelect id="ns-teacher"><option>Aïcha Mohamed</option><option>Omar Khaled</option><option>Sara Ahmed</option></QSelect></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div><QLabel>Date & time</QLabel><QInput id="ns-date" type="datetime-local" /></div>
          <div><QLabel>Duration</QLabel><QSelect id="ns-duration"><option>30 min</option><option>45 min</option><option>60 min</option><option>90 min</option></QSelect></div>
        </div>
      </div>
      <QErrorMsg id="ns-error" />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
        <QBtn size="sm" variant="ghost" onClick={onClose}>Cancel</QBtn>
        <button id="ns-submit" onClick={handleSubmit} style={{ borderRadius: R.full, padding: "8px 20px", fontSize: 13, fontFamily: "'Nunito', sans-serif", fontWeight: 700, background: Q.oceanTeal, color: "#fff", border: "none", cursor: "pointer" }}>Schedule</button>
      </div>
    </QModal>
  );
}

function PostAnnouncementModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const handleSubmit = () => {
    const subject = (document.getElementById("pa-subject") as HTMLInputElement)?.value.trim();
    const body    = (document.getElementById("pa-body")    as HTMLTextAreaElement)?.value.trim();
    const err = document.getElementById("pa-error");
    if (!subject || !body) { if (err) err.style.display = "block"; return; }
    if (err) err.style.display = "none";
    fakeSubmit("pa-submit", "Sending...", "✓ Sent", () => {
      (document.getElementById("pa-subject") as HTMLInputElement).value = "";
      (document.getElementById("pa-body") as HTMLTextAreaElement).value = "";
      onClose();
    });
  };
  return (
    <QModal open={open} onClose={onClose} title="Post an announcement">
      <div style={{ display: "grid", gap: 14 }}>
        <div><QLabel>Subject</QLabel><QInput id="pa-subject" placeholder="e.g. Platform maintenance this Sunday" /></div>
        <div><QLabel>Audience</QLabel><QSelect id="pa-audience"><option>All users</option><option>Teachers only</option><option>Parents only</option><option>Students only</option></QSelect></div>
        <div><QLabel>Delivery channel</QLabel><QSelect id="pa-channel"><option>In-app + Email</option><option>In-app only</option><option>Email only</option></QSelect></div>
        <div><QLabel>Message</QLabel><QTextarea id="pa-body" rows={4} placeholder="Write your announcement here…" /></div>
      </div>
      <QErrorMsg id="pa-error" />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
        <QBtn size="sm" variant="ghost" onClick={onClose}>Cancel</QBtn>
        <button id="pa-submit" onClick={handleSubmit} style={{ borderRadius: R.full, padding: "8px 20px", fontSize: 13, fontFamily: "'Nunito', sans-serif", fontWeight: 700, background: Q.oceanTeal, color: "#fff", border: "none", cursor: "pointer" }}>Send</button>
      </div>
    </QModal>
  );
}

// ─── No Live Sessions Modal ───────────────────────────────────────────────────
function NoLiveSessionsModal({
  open, onClose, onSchedule,
}: { open: boolean; onClose: () => void; onSchedule: () => void }) {
  return (
    <QModal open={open} onClose={onClose} title="Live Sessions">
      <div style={{ textAlign: "center", padding: "16px 0 8px" }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: Q.teal20, display: "flex", alignItems: "center",
          justifyContent: "center", margin: "0 auto 16px",
        }}>
          <Radio className="h-8 w-8" style={{ color: Q.mutedTeal }} />
        </div>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800, color: Q.deepBlue, margin: "0 0 8px" }}>
          No Ongoing Live Sessions
        </p>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: Q.slateTeal, margin: 0, lineHeight: 1.6 }}>
          There are no live sessions happening right now.<br />
          Check back later or schedule one below.
        </p>
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 24 }}>
        <QBtn size="sm" variant="ghost" onClick={onClose}>Dismiss</QBtn>
        <QBtn size="sm" onClick={() => { onClose(); onSchedule(); }}>
          Schedule a Session
        </QBtn>
      </div>
    </QModal>
  );
}

// ─── Security Alert row ───────────────────────────────────────────────────────
function SecurityAlert({ tone, icon: Icon, title, desc, source }: {
  tone: "red" | "yellow" | "green"; icon: React.ElementType;
  title: string; desc: string; source: string;
}) {
  const cfg = {
    red:    { bg: Q.coral10, hbg: "rgba(242,102,73,0.18)",  iconColor: Q.coralOrange, sourceBg: "rgba(242,102,73,0.10)" },
    yellow: { bg: Q.gold10,  hbg: "rgba(239,195,88,0.22)",  iconColor: Q.warmGold,    sourceBg: Q.gold10 },
    green:  { bg: Q.mint10,  hbg: "rgba(75,189,151,0.22)",  iconColor: Q.softMint,    sourceBg: Q.mint10 },
  }[tone];
  return (
    <motion.li
      whileHover={{ x: 5, backgroundColor: cfg.hbg }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      style={{ borderRadius: R.md, background: cfg.bg, cursor: "pointer" }}
      className="flex items-start gap-3 p-3"
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: cfg.iconColor }} />
      <div className="flex-1 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
        <div className="font-bold" style={{ color: Q.deepBlue }}>{title}</div>
        <div className="text-xs mt-0.5" style={{ color: Q.slateTeal }}>{desc}</div>
      </div>
      <div style={{ borderRadius: R.sm, background: cfg.sourceBg, color: cfg.iconColor, fontSize: 10, fontWeight: 700, padding: "2px 7px", display: "flex", alignItems: "center", gap: 3, fontFamily: "'Nunito', sans-serif", whiteSpace: "nowrap" }}>
        <Mail className="h-2.5 w-2.5" />{source}
      </div>
    </motion.li>
  );
}

// ─── Pending Validations ──────────────────────────────────────────────────────
const INITIAL_VALIDATIONS = [
  { id: 1,  t: "Video — Alphabet Lesson 4",            a: "Aïcha M.",  type: "Video" },
  { id: 2,  t: "PDF — Tajweed Workbook",               a: "Omar K.",   type: "PDF"   },
  { id: 3,  t: "Quiz — Vocabulary 12",                 a: "Sara A.",   type: "Quiz"  },
  { id: 4,  t: "Audio — Surah Recitation",             a: "Hamza Z.",  type: "Audio" },
  { id: 5,  t: "Video — Quran Memorisation Ep. 7",     a: "Nour E.",   type: "Video" },
  { id: 6,  t: "PDF — Arabic Grammar Cheat Sheet",     a: "Bilal M.",  type: "PDF"   },
  { id: 7,  t: "Quiz — Islamic Studies Module 3",      a: "Fatima Z.", type: "Quiz"  },
  { id: 8,  t: "Audio — Surah Al-Baqarah Part 1",     a: "Karim H.",  type: "Audio" },
  { id: 9,  t: "Video — Tajweed Rules Advanced",       a: "Mariam S.", type: "Video" },
  { id: 10, t: "PDF — Early Childhood Activity Pack",  a: "Rim B.",    type: "PDF"   },
];

const PREVIEW_COUNT = 4;

const typeStyle: Record<string, { color: string; bg: string }> = {
  Video: { color: Q.oceanTeal,   bg: Q.teal20  },
  PDF:   { color: Q.coralOrange, bg: Q.coral10 },
  Quiz:  { color: Q.warmGold,    bg: Q.gold10  },
  Audio: { color: Q.softMint,    bg: Q.mint10  },
};

function PendingValidations() {
  const navigate = useNavigate();
  const [items, setItems] = useState(INITIAL_VALIDATIONS);
  const [toast, setToast] = useState<{ msg: string; type: "approve" | "reject" } | null>(null);
  const [showAll, setShowAll] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handle = (id: number, action: "approve" | "reject") => {
    setItems(prev => prev.filter(v => v.id !== id));
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ msg: action === "approve" ? "You approved this validation" : "You rejected this validation", type: action });
    timerRef.current = setTimeout(() => setToast(null), 5000);
  };

  const pendingCount = items.length;
  const visibleItems = showAll ? items : items.slice(0, PREVIEW_COUNT);

  return (
    <QCard>
      {/* Header with badge + View all */}
      <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
        <div className="flex items-center gap-2.5">
          <h2 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800, color: Q.deepBlue, margin: 0 }}>
            Pending Validations
          </h2>
          {pendingCount > 0 && (
            <motion.span
              key={pendingCount}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              style={{
                borderRadius: R.full, background: Q.coralOrange, color: "#fff",
                fontSize: 11, fontWeight: 800, padding: "1px 8px",
                fontFamily: "'Nunito', sans-serif", lineHeight: "18px",
              }}
            >
              {pendingCount}
            </motion.span>
          )}
        </div>
        <button
          onClick={() => setShowAll(v => !v)}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}
        >
          {showAll ? "Show less ↑" : `View all (${pendingCount}) →`}
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 24 }}
            style={{
              marginBottom: 12, borderRadius: R.md, padding: "10px 14px",
              fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", gap: 8,
              background: toast.type === "approve" ? "rgba(75,189,151,0.14)" : "rgba(242,102,73,0.10)",
              color: toast.type === "approve" ? Q.softMint : Q.coralOrange,
              border: `1.5px solid ${toast.type === "approve" ? "rgba(75,189,151,0.35)" : "rgba(242,102,73,0.28)"}`,
            }}
          >
            {toast.type === "approve" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {items.length === 0 && !toast && (
            <motion.li key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ textAlign: "center", padding: "20px 0", fontFamily: "'Nunito', sans-serif", fontSize: 12, color: Q.mutedTeal }}>
              All validations handled ✓
            </motion.li>
          )}
          {visibleItems.map((v) => {
            const ts = typeStyle[v.type] ?? { color: Q.mutedTeal, bg: Q.offWhite };
            return (
              <motion.li
                key={v.id} layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                style={{ borderRadius: R.md, border: `1px solid ${Q.paleTeal}`, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", overflow: "hidden" }}
              >
                <div className="flex items-center gap-3">
                  {/* Type badge */}
                  <span style={{ borderRadius: R.sm, background: ts.bg, color: ts.color, fontSize: 10, fontWeight: 800, padding: "3px 8px", fontFamily: "'Nunito', sans-serif", whiteSpace: "nowrap", flexShrink: 0 }}>
                    {v.type}
                  </span>
                  <div>
                    <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 12, color: Q.deepBlue }}>{v.t}</div>
                    <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: Q.mutedTeal }}>by {v.a}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <motion.button
                    whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    onClick={() => handle(v.id, "reject")}
                    style={{ borderRadius: R.full, background: "rgba(242,102,73,0.10)", border: "none", padding: "7px 16px", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: Q.coralOrange, display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }}
                  >
                    <XCircle className="h-3.5 w-3.5" /> Refuse
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.06, filter: "brightness(1.08)" }} whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    onClick={() => handle(v.id, "approve")}
                    style={{ borderRadius: R.full, background: Q.softMint, border: "none", padding: "7px 16px", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </motion.button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {/* Collapsed hint when not showing all */}
      {!showAll && items.length > PREVIEW_COUNT && (
        <div style={{ marginTop: 12, textAlign: "center" }}>
          <button
            onClick={() => setShowAll(true)}
            style={{ background: Q.offWhite, border: `1.5px solid ${Q.paleTeal}`, borderRadius: R.full, padding: "6px 20px", fontSize: 12, fontWeight: 700, color: Q.slateTeal, fontFamily: "'Nunito', sans-serif", cursor: "pointer" }}
          >
            +{items.length - PREVIEW_COUNT} more waiting
          </button>
        </div>
      )}
    </QCard>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard() {
  const navigate = useNavigate();

  const [addUserOpen,       setAddUserOpen]       = useState(false);
  const [createProgramOpen, setCreateProgramOpen] = useState(false);
  const [newSessionOpen,    setNewSessionOpen]     = useState(false);
  const [announcementOpen,  setAnnouncementOpen]   = useState(false);
  const [noSessionOpen,     setNoSessionOpen]      = useState(false);
  const [showAllActivity,   setShowAllActivity]    = useState(false);
  const visibleActivity = showAllActivity ? ACTIVITY : ACTIVITY.slice(0, 5);

  const QUICK_ACTIONS = [
    { label: "Add User",          icon: Users,       description: "Create a new account",             action: () => setAddUserOpen(true) },
    { label: "Create Program",    icon: ShoppingBag, description: "Set up a new learning program",    action: () => setCreateProgramOpen(true) },
    { label: "New Session",       icon: Radio,       description: "Schedule an upcoming live session", action: () => setNewSessionOpen(true) },
    { label: "Post Announcement", icon: Mail,        description: "Send a message to users",          action: () => setAnnouncementOpen(true) },
  ];

  return (
    <DashboardLayout
      title="Overview"
    >
      {/* ── Modals ── */}
      <AddUserModal          open={addUserOpen}       onClose={() => setAddUserOpen(false)} />
      <CreateProgramModal    open={createProgramOpen} onClose={() => setCreateProgramOpen(false)} />
      <NewSessionModal       open={newSessionOpen}    onClose={() => setNewSessionOpen(false)} />
      <PostAnnouncementModal open={announcementOpen}  onClose={() => setAnnouncementOpen(false)} />
      <NoLiveSessionsModal
        open={noSessionOpen}
        onClose={() => setNoSessionOpen(false)}
        onSchedule={() => setNewSessionOpen(true)}
      />

      {/* ── Top bar ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 20, color: Q.slateTeal }}>
          Welcome back Admin. Here's what's happening today!
        </div>
        <QBtn size="md" onClick={() => setNoSessionOpen(true)} iconRight={<ArrowUpRight className="h-4 w-4" />}>
          Live Sessions
        </QBtn>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ClickableStatCard to="/utilisateurs">
          <StatCard label="Total Users" value="48 720" delta={12.4} tone="green" icon={Users} />
        </ClickableStatCard>
        <ClickableStatCard to="/sessions-live">
          <StatCard label="Today's Sessions" value="14" delta={2.1} tone="yellow" icon={Radio} />
        </ClickableStatCard>
        <ClickableStatCard to="/commandes">
          <StatCard label="Shop Orders" value="1 284" delta={17.6} tone="green" icon={ShoppingBag} />
        </ClickableStatCard>
        <ClickableStatCard to="/paiements">
          <StatCard label="Monthly Revenue" value="$ 31 540" delta={9.2} tone="yellow" icon={Wallet} />
        </ClickableStatCard>
      </div>

      {/* ── ACTION HUB ── */}
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <PendingValidations />
        </div>
        <div className="flex flex-col gap-5">
          <QCard>
            <SectionTitle>Quick Actions</SectionTitle>
            <div className="grid grid-cols-2 gap-2.5">
              {QUICK_ACTIONS.map((q) => (
                <motion.button
                  key={q.label}
                  whileHover={{ scale: 1.05, background: Q.teal20 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  onClick={q.action}
                  style={{
                    borderRadius: R.md, border: `1.5px solid ${Q.paleTeal}`, background: Q.offWhite,
                    padding: "10px 12px", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700,
                    color: Q.slateTeal, display: "flex", alignItems: "center", gap: 6,
                    cursor: "pointer", textAlign: "left",
                  }}
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" style={{ color: Q.oceanTeal }} />
                  {q.label}
                </motion.button>
              ))}
            </div>
          </QCard>
          <QCard style={{ padding: "20px" }}>
            <SectionTitle>Security Alerts</SectionTitle>
            <ul className="space-y-3">
              <SecurityAlert tone="red"    icon={ShieldAlert}  title="3 suspicious login attempts" desc="IPs automatically blocked" source="Email"   />
              <SecurityAlert tone="yellow" icon={Clock}        title="Scheduled Maintenance"        desc="Sunday 02:00 — 04:00"     source="System"  />
              <SecurityAlert tone="green"  icon={CheckCircle2} title="All services operational"     desc="Uptime 99.98%"            source="Monitor" />
            </ul>
          </QCard>
        </div>
      </div>

      {/* ── Revenue + Plan Distribution ── */}
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <QCard>
            <div className="flex items-center justify-between mb-4">
              <SectionTitle>Revenue Analysis</SectionTitle>
              <QChip color={Q.softMint} bg={Q.mint10}>+18.4% vs last year</QChip>
            </div>
            <RevenueChart />
          </QCard>
        </div>
        <QCard>
          <SectionTitle>Enrollment Distribution</SectionTitle>
          <EnrollmentChart />
        </QCard>
      </div>

      {/* ── User Growth + Weekly Sessions ── */}
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <QCard>
            <SectionTitle>User Growth</SectionTitle>
            <GrowthChart />
          </QCard>
        </div>
        <QCard>
          <SectionTitle>Weekly Sessions</SectionTitle>
          <SessionsChart />
        </QCard>
      </div>

      {/* ── Recent Activity + Recent Payments + Platform Status ── */}
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <QCard>
            <div className="flex items-center justify-between mb-1">
              <SectionTitle>Recent Activity</SectionTitle>
              <button
                onClick={() => setShowAllActivity(v => !v)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}
              >
                {showAllActivity ? "Show less ↑" : `Show all (${ACTIVITY.length}) ↓`}
              </button>
            </div>
            <ul style={{ borderTop: `1px solid ${Q.paleTeal}` }}>
              {visibleActivity.map((a, i) => (
                <li key={i} className="flex items-center gap-3 py-3.5" style={{ borderBottom: `1px solid ${Q.paleTeal}` }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: a.dot, flexShrink: 0, display: "inline-block" }} />
                  <div className="flex-1 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    <span style={{ fontWeight: 700, color: Q.deepBlue }}>{a.who}</span>{" "}
                    <span style={{ color: Q.slateTeal }}>{a.what}</span>
                  </div>
                  <span style={{ fontSize: 11, color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif", whiteSpace: "nowrap" }}>{a.time}</span>
                </li>
              ))}
            </ul>
          </QCard>
        </div>

        <div className="flex flex-col gap-5">
          <QCard>
            <div className="flex items-center justify-between mb-4">
              <SectionTitle>Recent Payments</SectionTitle>
              <button
                onClick={() => navigate("/payments")}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}
              >
                View all →
              </button>
            </div>
            <ul className="space-y-3">
              {[
                { n: "Fatima Z.", p: "Baraem · €19" },
                { n: "Hamza A.",  p: "Family · €29"  },
                { n: "Lina K.",   p: "Road · €9"     },
                { n: "Karim H.",  p: "Baraem · €99"  },
              ].map((p, i) => (
                <li key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div style={{ width: 36, height: 36, borderRadius: R.full, background: Q.teal20, color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 13, display: "grid", placeItems: "center" }}>
                      {p.n[0]}
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13, color: Q.deepBlue }}>{p.n}</div>
                      <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: Q.mutedTeal }}>{p.p}</div>
                    </div>
                  </div>
                  <QChip color={Q.softMint} bg={Q.mint10}>Paid</QChip>
                </li>
              ))}
            </ul>
          </QCard>

          <QCard>
            <SectionTitle>Platform Status</SectionTitle>
            <ul className="space-y-3">
              {[
                { s: "API Gateway",    v: "Operational", ok: true,  m: "12 ms"  },
                { s: "Database",       v: "Operational", ok: true,  m: "8 ms"   },
                { s: "Live Streaming", v: "Degraded",    ok: false, m: "210 ms" },
                { s: "CDN Storage",    v: "Operational", ok: true,  m: "32 ms"  },
                { s: "Email Service",  v: "Operational", ok: true,  m: "—"      },
              ].map((h, i) => (
                <li key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Server className="h-3.5 w-3.5" style={{ color: Q.mutedTeal }} />
                    <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 600, color: Q.deepBlue }}>{h.s}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: Q.mutedTeal }}>{h.m}</span>
                    <QChip color={h.ok ? Q.softMint : Q.warmGold} bg={h.ok ? Q.mint10 : Q.gold10}>{h.v}</QChip>
                  </div>
                </li>
              ))}
            </ul>
          </QCard>
        </div>
      </div>

      <div className="h-8" />
    </DashboardLayout>
  );
}
export default Dashboard;

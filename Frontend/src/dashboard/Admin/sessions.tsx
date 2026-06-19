import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { motion, type Variants } from "framer-motion";
import { useState, useRef, useEffect, type ReactNode, type ChangeEvent } from "react";
import {
  Plus, Radio, Users, Clock, Video, Pencil, Trash2, Share2,
  ChevronLeft, ChevronRight, X, Upload,
  BookOpen, User, Layers, PlayCircle, Eye,
  CheckCircle2, Filter,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "../../components/ui-admin/dialog";
import { Button } from "../../components/ui-admin/button";
import { Input } from "../../components/ui-admin/input";
import { Label } from "../../components/ui-admin/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../../components/ui-admin/select";
 
 
// ─── Design Tokens ────────────────────────────────────────────────────────────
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
  coral10:     "rgba(242,102,73,0.10)",
  mint10:      "rgba(75,189,151,0.12)",
};
 
// ─── Helpers ──────────────────────────────────────────────────────────────────
function getWeekDates(baseDate: Date | string | number): Date[] {
  const d = new Date(baseDate);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return date;
  });
}
 
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const HOURS = Array.from({ length: 12 }, (_, i) => `${(8 + i).toString().padStart(2, "0")}:00`);
 
type SessionTone = "teal" | "green" | "yellow" | "red";
const TONE_MAP: Record<SessionTone, { bg: string; border: string; text: string }> = {
  teal:   { bg: Q.teal20,  border: Q.oceanTeal,   text: Q.oceanTeal  },
  green:  { bg: Q.mint10,  border: Q.softMint,    text: Q.softMint   },
  yellow: { bg: Q.gold10,  border: Q.warmGold,    text: Q.warmGold   },
  red:    { bg: Q.coral10, border: Q.coralOrange, text: Q.coralOrange },
};

type SessionEvent = {
  id: number;
  dayOffset: number | "TODAY";
  start: number;
  len: number;
  title: string;
  teacher: string;
  program: string;
  module: string;
  class: string;
  participants: number;
  duration: string;
  tone: SessionTone;
  live: boolean;
};

// ─── Pill Badge ────────────────────────────────────────────────────────────────
type PillTone = "teal" | "green" | "yellow" | "red" | "muted";
const PILL_STYLES: Record<PillTone, { bg: string; color: string }> = {
  teal:   { bg: Q.teal20,   color: Q.oceanTeal   },
  green:  { bg: Q.mint10,   color: Q.softMint    },
  yellow: { bg: Q.gold10,   color: Q.warmGold    },
  red:    { bg: Q.coral10,  color: Q.coralOrange  },
  muted:  { bg: Q.offWhite, color: Q.slateTeal   },
};
function Pill({ tone = "teal", children }: { tone?: PillTone; children: ReactNode }) {
  const s = PILL_STYLES[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", borderRadius: 9999, padding: "2px 8px", fontSize: 11, fontWeight: 700, background: s.bg, color: s.color, fontFamily: "'Nunito', sans-serif" }}>
      {children}
    </span>
  );
}
 
// ─── Data ─────────────────────────────────────────────────────────────────────
// FIX: All live sessions share dayOffset = TODAY's weekday index (0=Mon…6=Sun)
// Non-live sessions keep their original spread across the week.
// We compute todayDayOffset at runtime inside the component and pass it in,
// but for the static BASE_EVENTS we use a sentinel (-1) for live sessions and
// resolve it to the real day in the component.
 
const BASE_EVENTS = [
  { id: 1,  dayOffset: "TODAY", start: 0, len: 1, title: "Tajweed Basics",      teacher: "Aïcha Mohamed",  program: "Road Qabas",    module: "Tajweed Intro",    class: "Class A",   participants: 24, duration: "45 min", tone: "teal",   live: true  },
  { id: 2,  dayOffset: 1,       start: 2, len: 2, title: "Alphabet Q&A",        teacher: "Omar Khaled",    program: "Baraem Qabas",  module: "Arabic Letters",   class: "Class B",   participants: 18, duration: "60 min", tone: "green",  live: false },
  { id: 3,  dayOffset: 2,       start: 1, len: 1, title: "Group Recitation",    teacher: "Karim Habibi",   program: "Road Qabas",    module: "Surah Review",     class: "Class A",   participants: 30, duration: "45 min", tone: "yellow", live: false },
  { id: 4,  dayOffset: 3,       start: 4, len: 2, title: "Surah Workshop",      teacher: "Sara Ahmed",     program: "Family",        module: "Short Surahs",     class: "Family G1", participants: 12, duration: "90 min", tone: "red",    live: false },
  { id: 5,  dayOffset: "TODAY", start: 3, len: 1, title: "Memorisation",        teacher: "Hamza Zaroun",   program: "Baraem Qabas",  module: "Al-Fatiha",        class: "Class C",   participants: 22, duration: "45 min", tone: "teal",   live: true  },
  { id: 6,  dayOffset: 5,       start: 5, len: 2, title: "Parent Live Q&A",     teacher: "Mariam Saadi",   program: "Family",        module: "Parent Guidance",  class: "Family G2", participants: 35, duration: "60 min", tone: "green",  live: false },
  { id: 7,  dayOffset: 6,       start: 2, len: 1, title: "Vocabulary Session",  teacher: "Fatima Z.",      program: "Road Qabas",    module: "Vocab Module 3",   class: "Class B",   participants: 19, duration: "45 min", tone: "yellow", live: false },
];
 
const INIT_RECORDINGS = [
  { id: 1, title: "Surah Fajr Review",         program: "Road Qabas",   module: "Surah Review",     class: "Class B",   teacher: "Karim Habibi",  date: "Oct 24, 09:00", duration: "45 min" },
  { id: 2, title: "Tajweed Level 1",           program: "Road Qabas",   module: "Tajweed Intro",    class: "Class A",   teacher: "Aïcha Mohamed", date: "Oct 23, 14:00", duration: "38 min" },
  { id: 3, title: "Memorisation Al-Ikhlas",    program: "Baraem Qabas", module: "Short Surahs",     class: "Class C",   teacher: "Hamza Zaroun",  date: "Oct 22, 10:30", duration: "52 min" },
  { id: 4, title: "Pronunciation Workshop",    program: "Baraem Qabas", module: "Arabic Letters",   class: "Class B",   teacher: "Omar Khaled",   date: "Oct 21, 16:00", duration: "41 min" },
  { id: 5, title: "Parent Q&A Session",        program: "Family",       module: "Parent Guidance",  class: "Family G1", teacher: "Mariam Saadi",  date: "Oct 20, 18:00", duration: "55 min" },
];
 
type DialogProps = { open: boolean; onClose: () => void };
type SessionDetailDialogProps = DialogProps & { session: typeof BASE_EVENTS[number] | null };
type EditRecordingDialogProps = DialogProps & { rec: typeof INIT_RECORDINGS[number] | null; onSave: (rec: typeof INIT_RECORDINGS[number]) => void };
type DeleteDialogProps = DialogProps & { title: string; onConfirm: () => void };
type NewSessionDialogProps = DialogProps;
type ShareDialogProps = DialogProps & { rec: typeof INIT_RECORDINGS[number] | null };
 
// ─── Session Detail Dialog ─────────────────────────────────────────────────────
function SessionDetailDialog({ session, open, onClose }: SessionDetailDialogProps) {
  if (!session) return null;
  const tone = TONE_MAP[session.tone as keyof typeof TONE_MAP] ?? TONE_MAP.teal;
 
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-0 overflow-hidden">
        <div className="relative h-20" style={{ background: `linear-gradient(135deg, ${tone.border}99, ${tone.border}33)` }}>
          <button onClick={onClose} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/20 hover:bg-black/35 transition text-white">
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="absolute bottom-3 left-5 flex items-center gap-2">
            {session.live && (
              <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ background: Q.coralOrange }}>
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse inline-block" />
                LIVE
              </span>
            )}
            <span className="text-xs font-bold text-white/80" style={{ fontFamily: "'Nunito', sans-serif" }}>{session.program}</span>
          </div>
        </div>
 
        <div className="px-6 py-5">
          <h2 className="text-lg font-bold mb-1" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>{session.title}</h2>
          <p className="text-sm mb-4" style={{ color: Q.mutedTeal }}>{session.module}</p>
 
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { icon: User,      label: "Teacher",        value: session.teacher },
              { icon: Layers,    label: "Program",        value: session.program },
              { icon: BookOpen,  label: "Module",         value: session.module },
              { icon: Users,     label: "Class",          value: session.class },
              { icon: Clock,     label: "Duration",       value: session.duration },
              { icon: Eye,       label: "Est. Attendees", value: `${session.participants} students` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-2.5 rounded-xl px-3 py-2.5" style={{ background: Q.offWhite }}>
                <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: Q.oceanTeal }} />
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>{label}</div>
                  <div style={{ marginTop: 2, fontSize: 13, fontWeight: 700, color: Q.deepBlue, fontFamily: "'Nunito', sans-serif" }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
 
          <div className="flex gap-2">
            {session.live ? (
              <Button className="flex-1 text-white font-bold" style={{ background: Q.coralOrange, fontFamily: "'Nunito', sans-serif" }}
                onClick={() => alert(`Joining live session: ${session.title}`)}>
                <PlayCircle className="mr-2 h-4 w-4" /> Join Live Session
              </Button>
            ) : (
              <Button className="flex-1 text-white" style={{ background: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}
                onClick={() => alert(`Session is not live yet.`)}>
                <Clock className="mr-2 h-4 w-4" /> Scheduled
              </Button>
            )}
            <Button variant="outline" onClick={onClose} className="rounded-xl">Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
 
// ─── Edit Recording Dialog (FIXED) ────────────────────────────────────────────
function EditRecordingDialog({ rec, open, onClose, onSave }: EditRecordingDialogProps) {
  const [form, setForm] = useState<typeof INIT_RECORDINGS[number] | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
 
  // FIX: useEffect to properly sync form state when rec changes
  useEffect(() => {
    if (rec) {
      setForm({ ...rec });
      setSaving(false);
      setSaved(false);
    }
  }, [rec]);
 
  if (!rec || !form) return null;
 
  const h = (k: string) => (v: string) => setForm((f) => f ? { ...f, [k]: v } as typeof INIT_RECORDINGS[number] : f);
  const hInput = (k: string) => (e: ChangeEvent<HTMLInputElement>) => setForm((f) => f ? { ...f, [k]: e.target.value } as typeof INIT_RECORDINGS[number] : f);
 
  const submit = () => {
    setSaving(true);
    setTimeout(() => {
      onSave({ ...form });
      setSaving(false);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 700);
    }, 900);
  };
 
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-0 overflow-hidden">
        <div className="relative h-16" style={{ background: `linear-gradient(135deg, ${Q.warmGold}99, ${Q.warmGold}33)` }}>
          <button onClick={onClose} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/20 hover:bg-black/30 transition" style={{ color: Q.deepBlue }}>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="px-6 pt-4 pb-6">
          <h3 className="mb-4 text-base font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Edit Recording</h3>
          <div className="grid gap-3">
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Title</Label>
              <Input value={form.title ?? ""} onChange={hInput("title")} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Program</Label>
                <Select value={form.program ?? ""} onValueChange={h("program")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Road Qabas">Road Qabas</SelectItem>
                    <SelectItem value="Baraem Qabas">Baraem Qabas</SelectItem>
                    <SelectItem value="Family">Family</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Duration</Label>
                <Input value={form.duration ?? ""} onChange={hInput("duration")} placeholder="45 min" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Module</Label>
                <Input value={form.module ?? ""} onChange={hInput("module")} />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Class</Label>
                <Input value={form.class ?? ""} onChange={hInput("class")} />
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Teacher</Label>
              <Input value={form.teacher ?? ""} onChange={hInput("teacher")} />
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
            <Button className="text-white min-w-[90px]" style={{ background: Q.oceanTeal }} onClick={submit} disabled={saving || saved}>
              {saved ? "✓ Saved" : saving ? "Saving…" : "Save"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
 
// ─── Delete Dialog ─────────────────────────────────────────────────────────────
function DeleteDialog({ title, open, onClose, onConfirm }: DeleteDialogProps) {
  const [deleting, setDeleting] = useState(false);
  if (!open) return null;
  const confirm = () => { setDeleting(true); setTimeout(() => { onConfirm(); setDeleting(false); onClose(); }, 800); };
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[360px] rounded-2xl">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full" style={{ background: Q.coral10 }}>
            <Trash2 className="h-6 w-6" style={{ color: Q.coralOrange }} />
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Delete Recording</h3>
            <p className="mt-1 text-sm" style={{ color: Q.slateTeal }}>
              Delete <span className="font-bold" style={{ color: Q.deepBlue }}>{title}</span>? This cannot be undone.
            </p>
          </div>
          <div className="flex w-full gap-2">
            <Button variant="outline" className="flex-1" onClick={onClose} disabled={deleting}>Cancel</Button>
            <Button className="flex-1 text-white" style={{ background: Q.coralOrange }} onClick={confirm} disabled={deleting}>
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
 
// ─── New Session Dialog ────────────────────────────────────────────────────────
function NewSessionDialog({ open, onClose }: NewSessionDialogProps) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
 
  const submit = () => {
    const title = (document.getElementById("ns-title") as HTMLInputElement | null)?.value?.trim();
    const err = document.getElementById("ns-err");
    if (!title) { err?.classList.remove("hidden"); return; }
    err?.classList.add("hidden");
    setSaving(true);
    setTimeout(() => { setSaving(false); setSaved(true); setTimeout(() => { setSaved(false); onClose(); }, 700); }, 1000);
  };
 
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-0 overflow-hidden">
        <div className="relative h-16" style={{ background: `linear-gradient(135deg, ${Q.oceanTeal}99, ${Q.oceanTeal}33)` }}>
          <button onClick={onClose} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/20 text-white hover:bg-black/35 transition">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="px-6 pt-4 pb-6">
          <h3 className="mb-4 font-bold text-base" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Schedule New Session</h3>
          <div className="grid gap-3">
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Session Title</Label>
              <Input id="ns-title" placeholder="e.g. Live Tajweed Review" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Program</Label>
                <Select defaultValue="Road Qabas">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Road Qabas">Road Qabas</SelectItem>
                    <SelectItem value="Baraem Qabas">Baraem Qabas</SelectItem>
                    <SelectItem value="Family">Family</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Teacher</Label>
                <Select defaultValue="Aïcha Mohamed">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Aïcha Mohamed">Aïcha Mohamed</SelectItem>
                    <SelectItem value="Omar Khaled">Omar Khaled</SelectItem>
                    <SelectItem value="Karim Habibi">Karim Habibi</SelectItem>
                    <SelectItem value="Sara Ahmed">Sara Ahmed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Date & Time</Label>
                <Input type="datetime-local" />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide" style={{ color: Q.slateTeal }}>Duration</Label>
                <Select defaultValue="45">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 min</SelectItem>
                    <SelectItem value="45">45 min</SelectItem>
                    <SelectItem value="60">60 min</SelectItem>
                    <SelectItem value="90">90 min</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <p id="ns-err" className="hidden mt-2 text-sm font-medium" style={{ color: Q.coralOrange }}>Please enter a session title.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
            <Button className="text-white min-w-[110px]" style={{ background: Q.oceanTeal }} onClick={submit} disabled={saving || saved}>
              {saved ? "✓ Scheduled" : saving ? "Scheduling…" : "Schedule"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
 
// ─── Social Media SVG Icons ────────────────────────────────────────────────────
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);
 
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
 
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
 
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18">
    <defs>
      <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#ffd879"/>
        <stop offset="25%" stopColor="#f9a134"/>
        <stop offset="50%" stopColor="#e1306c"/>
        <stop offset="75%" stopColor="#833ab4"/>
        <stop offset="100%" stopColor="#405de6"/>
      </radialGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#ig-grad)"/>
    <circle cx="12" cy="12" r="4.5" fill="none" stroke="white" strokeWidth="1.8"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="white"/>
  </svg>
);
 
// ─── Share Dialog (FIXED with social media logos) ──────────────────────────────
function ShareDialog({ rec, open, onClose }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  if (!rec) return null;
  const fakeUrl = `https://qabas.io/recordings/${rec.id}`;
  const copy = () => { navigator.clipboard?.writeText(fakeUrl).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };
 
  const channels = [
    { label: "Email",     icon: <EmailIcon />,     bg: "#F3F4F6", color: "#374151" },
    { label: "WhatsApp",  icon: <WhatsAppIcon />,  bg: "#E7FBF0", color: "#128C7E" },
    { label: "Facebook",  icon: <FacebookIcon />,  bg: "#EEF4FF", color: "#1877F2" },
    { label: "Instagram", icon: <InstagramIcon />, bg: "#FDF2F8", color: "#C13584" },
  ];
 
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[400px] rounded-2xl">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Share Recording</DialogTitle>
        </DialogHeader>
        <p className="text-sm mb-3" style={{ color: Q.slateTeal }}>{rec.title}</p>
        <div className="flex gap-2">
          <input readOnly value={fakeUrl} className="flex-1 rounded-xl border px-3 py-2 text-sm" style={{ background: Q.offWhite, color: Q.deepBlue, borderColor: Q.paleTeal }} />
          <Button className="text-white rounded-xl px-4" style={{ background: copied ? Q.softMint : Q.oceanTeal }} onClick={copy}>
            {copied ? "✓" : "Copy"}
          </Button>
        </div>
        <div className="mt-4 flex gap-2">
          {channels.map(({ label, icon, bg, color }) => (
            <button
              key={label}
              onClick={() => alert(`Sharing via ${label}`)}
              className="flex flex-1 flex-col items-center gap-1.5 rounded-xl py-3 transition hover:opacity-80 active:scale-95"
              style={{ background: bg, border: `1px solid ${color}22` }}
            >
              {icon}
              <span style={{ fontSize: 10, fontWeight: 700, color, fontFamily: "'Nunito', sans-serif" }}>{label}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
 
// ─── Main Component ────────────────────────────────────────────────────────────
function Sessions() {
  const today = new Date();
  const [weekBase, setWeekBase] = useState(today);
  const [calFilter, setCalFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedSession, setSelectedSession] = useState<typeof BASE_EVENTS[number] | null>(null);
  const [newSessionOpen, setNewSessionOpen] = useState(false);
  const [recordings, setRecordings] = useState(INIT_RECORDINGS);
  const [editRec, setEditRec] = useState<typeof INIT_RECORDINGS[number] | null>(null);
  const [deleteRec, setDeleteRec] = useState<typeof INIT_RECORDINGS[number] | null>(null);
  const [shareRec, setShareRec] = useState<typeof INIT_RECORDINGS[number] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importedFiles, setImportedFiles] = useState<{ name: string; size: string; date: string }[]>([]);
 
  const weekDates = getWeekDates(weekBase);
  const prevWeek = () => { const d = new Date(weekBase); d.setDate(d.getDate() - 7); setWeekBase(d); };
  const nextWeek = () => { const d = new Date(weekBase); d.setDate(d.getDate() + 7); setWeekBase(d); };
  const goToday  = () => setWeekBase(today);
 
  // FIX: Compute today's column index (Mon=0 … Sun=6) in the current week view
  const todayDayOffset = (() => {
    const idx = weekDates.findIndex(d => d.toDateString() === today.toDateString());
    return idx >= 0 ? idx : 0; // fallback to Monday if today not in view
  })();
 
  // Resolve "TODAY" sentinel in events
  const resolvedEvents = BASE_EVENTS.map(e =>
    e.dayOffset === "TODAY" ? { ...e, dayOffset: todayDayOffset } : e
  );
 
  const monthLabel = (() => {
    const months = [...new Set(weekDates.map(d => d.getMonth()))];
    if (months.length === 1) return `${MONTH_NAMES[months[0]]} ${weekDates[0].getFullYear()}`;
    return `${MONTH_NAMES[months[0]]} – ${MONTH_NAMES[months[1]]} ${weekDates[0].getFullYear()}`;
  })();
 
  const filteredEvents = resolvedEvents.filter(e => {
    if (calFilter !== "all" && e.program !== calFilter) return false;
    if (statusFilter === "live" && !e.live) return false;
    if (statusFilter === "scheduled" && e.live) return false;
    return true;
  });
 
  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const pdfs = files.filter(f => f.type === "application/pdf");
    if (pdfs.length === 0) { alert("Please select PDF files only."); return; }
    setImportedFiles(prev => [...prev, ...pdfs.map(f => ({ name: f.name, size: `${(f.size / 1024).toFixed(1)} KB`, date: new Date().toLocaleDateString() }))]);
    e.target.value = "";
  };
 
  const cardVariants: Variants = {
    rest: { scale: 1, y: 0 },
    hover: {
      scale: 1.015,
      y: -3,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 22,
      },
    },
  };
 
  const statCards = [
    { label: "Today's Sessions", value: "24", delta: 8, tone: "teal", icon: Radio },
    { label: "Avg. Participants", value: "38", delta: 5.2, tone: "green", icon: Users },
    { label: "Avg. Duration", value: "42 min", delta: 3.4, tone: "yellow", icon: Clock },
    { label: "Recordings", value: String(recordings.length), delta: 11.8, tone: "red", icon: Video },
  ] as const;
 
  return (
    <DashboardLayout title="Live Sessions">
      {/* Welcome bar — FIX: "Go Live" button removed */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 20, color: Q.slateTeal }}>
          Schedule, manage, and review all live sessions across your programs.
        </div>
      </div>
 
      {/* ── Stat Cards ── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <motion.div key={card.label} variants={cardVariants} initial="rest" whileHover="hover">
            <StatCard label={card.label} value={card.value} delta={card.delta} tone={card.tone} icon={card.icon} />
          </motion.div>
        ))}
      </div>
 
      {/* ── Calendar Header ── */}
      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 18, color: Q.deepBlue }}>{monthLabel}</span>
          <div className="flex items-center gap-1">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={prevWeek}
              className="grid h-8 w-8 place-items-center rounded-lg border transition"
              style={{ borderColor: Q.paleTeal, color: Q.slateTeal }}>
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} onClick={goToday}
              className="rounded-full px-3 py-1 text-xs font-bold border transition"
              style={{ borderColor: Q.paleTeal, color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}>
              Today
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={nextWeek}
              className="grid h-8 w-8 place-items-center rounded-lg border transition"
              style={{ borderColor: Q.paleTeal, color: Q.slateTeal }}>
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
 
        <div className="flex flex-wrap items-center gap-2">
          <Select value={calFilter} onValueChange={setCalFilter}>
            <SelectTrigger className="h-9 w-[160px] rounded-full text-xs" style={{ borderColor: Q.paleTeal }}>
              <Filter className="mr-1.5 h-3.5 w-3.5" style={{ color: Q.oceanTeal }} />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="z-[9999]">
              <SelectItem value="all">All Programs</SelectItem>
              <SelectItem value="Road Qabas">Road Qabas</SelectItem>
              <SelectItem value="Baraem Qabas">Baraem Qabas</SelectItem>
              <SelectItem value="Family">Family</SelectItem>
            </SelectContent>
          </Select>
 
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-[140px] rounded-full text-xs" style={{ borderColor: Q.paleTeal }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="z-[9999]">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="live">Live Now</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
            </SelectContent>
          </Select>
 
          <Button className="h-9 rounded-full text-white text-xs" style={{ background: Q.oceanTeal, fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}
            onClick={() => setNewSessionOpen(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" /> New Session
          </Button>
        </div>
      </div>
 
      {/* ── Calendar Grid ── */}
      <motion.div variants={cardVariants} initial="rest" whileHover="hover">
        <SectionCard>
          <div className="overflow-x-auto">
            <div style={{ minWidth: 800 }}>
              {/* Day headers */}
              <div className="grid gap-2 pb-3" style={{ gridTemplateColumns: "64px repeat(7, 1fr)" }}>
                <div />
                {weekDates.map((date, i) => {
                  const isToday = date.toDateString() === today.toDateString();
                  return (
                    <div key={i} className="rounded-xl py-2 text-center" style={{ background: isToday ? Q.teal20 : Q.offWhite }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>{DAY_LABELS[i]}</div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: isToday ? Q.oceanTeal : Q.deepBlue, fontFamily: "'Nunito', sans-serif" }}>{date.getDate()}</div>
                    </div>
                  );
                })}
              </div>
 
              {/* Grid body */}
              <div className="relative grid gap-2" style={{ gridTemplateColumns: "64px repeat(7, 1fr)" }}>
                {/* Hour labels */}
                <div>
                  {HOURS.map(h => (
                    <div key={h} style={{ height: 56, display: "flex", alignItems: "flex-start", paddingTop: 4, fontSize: 11, color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif", fontWeight: 600, justifyContent: "flex-end", paddingRight: 8 }}>
                      {h}
                    </div>
                  ))}
                </div>
 
                {/* Day columns */}
                {weekDates.map((_, dayIdx) => (
                  <div key={dayIdx} className="relative">
                    {HOURS.map((h) => (
                      <div key={h} style={{ height: 56, borderRadius: 8, border: `1px dashed ${Q.paleTeal}`, marginBottom: 8 }} />
                    ))}
                    {filteredEvents.filter(e => e.dayOffset === dayIdx).map((e) => {
                      const tone = TONE_MAP[e.tone as SessionTone] ?? TONE_MAP.teal;
                      return (
                        <motion.div
                          key={e.id}
                          whileHover={{ scale: 1.04, zIndex: 10 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: "spring", stiffness: 340, damping: 24 }}
                          onClick={() => setSelectedSession(e)}
                          style={{
                            position: "absolute",
                            insetInline: "2px",
                            top: e.start * 64,
                            height: e.len * 64 - 8,
                            borderRadius: 12,
                            background: tone.bg,
                            borderLeft: `4px solid ${tone.border}`,
                            padding: "6px 8px",
                            cursor: "pointer",
                            overflow: "hidden",
                          }}
                        >
                          <div style={{ fontSize: 11, fontWeight: 800, color: Q.deepBlue, fontFamily: "'Nunito', sans-serif", lineHeight: 1.2 }}>{e.title}</div>
                          <div style={{ fontSize: 10, color: Q.slateTeal, fontFamily: "'Nunito', sans-serif", marginTop: 2 }}>{e.teacher}</div>
                          {e.live && (
                            <div style={{ marginTop: 3, display: "inline-flex", alignItems: "center", gap: 3, borderRadius: 9999, background: Q.coralOrange, color: "#fff", fontSize: 9, fontWeight: 800, padding: "1px 6px", fontFamily: "'Nunito', sans-serif" }}>
                              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff", display: "inline-block", animation: "pulse 1.5s infinite" }} />
                              LIVE
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </motion.div>
 
      {/* ── Import PDF Section ── */}
      <motion.div variants={cardVariants} initial="rest" whileHover="hover" className="mt-4">
        <SectionCard>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 14, color: Q.deepBlue }}>Import Schedule (PDF)</h4>
              <p style={{ fontSize: 12, color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>Upload a PDF to add sessions from an external schedule</p>
            </div>
            <div className="flex items-center gap-3">
              <input ref={fileInputRef} type="file" accept=".pdf" multiple className="hidden" onChange={handleImport} />
              <Button variant="outline" className="rounded-full h-9 text-sm" style={{ borderColor: Q.paleTeal, color: Q.slateTeal, fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}
                onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-1.5 h-4 w-4" /> Upload PDF
              </Button>
            </div>
          </div>
 
          {importedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              {importedFiles.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5"
                  style={{ background: Q.mint10, border: `1px solid ${Q.softMint}33` }}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" style={{ color: Q.softMint }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: Q.deepBlue, fontFamily: "'Nunito', sans-serif" }}>{f.name}</span>
                    <span style={{ fontSize: 11, color: Q.mutedTeal }}>{f.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 11, color: Q.mutedTeal }}>{f.date}</span>
                    <button onClick={() => setImportedFiles(p => p.filter((_, j) => j !== i))} style={{ color: Q.coralOrange, background: "none", border: "none", cursor: "pointer", display: "flex" }}>
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </SectionCard>
      </motion.div>
 
      {/* ── Recordings Table ── */}
      <motion.div variants={cardVariants} initial="rest" whileHover="hover" className="mt-6">
        <SectionCard title="Recent Recordings">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>
                  <th className="px-3 py-3 font-semibold">Session</th>
                  <th className="px-3 py-3 font-semibold">Program</th>
                  <th className="px-3 py-3 font-semibold">Module</th>
                  <th className="px-3 py-3 font-semibold">Class</th>
                  <th className="px-3 py-3 font-semibold">Teacher</th>
                  <th className="px-3 py-3 font-semibold">Date</th>
                  <th className="px-3 py-3 font-semibold">Duration</th>
                  <th className="px-3 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recordings.map((r) => (
                  <motion.tr key={r.id}
                    whileHover={{ backgroundColor: "rgba(16,135,139,0.04)" }}
                    transition={{ duration: 0.15 }}
                    className="border-t" style={{ borderColor: `${Q.paleTeal}80` }}>
                    <td className="px-3 py-3.5 font-bold" style={{ color: Q.oceanTeal, fontFamily: "'Nunito', sans-serif" }}>{r.title}</td>
                    <td className="px-3 py-3.5"><Pill tone="teal">{r.program}</Pill></td>
                    <td className="px-3 py-3.5"><Pill tone="yellow">{r.module}</Pill></td>
                    <td className="px-3 py-3.5 text-muted-foreground">{r.class}</td>
                    <td className="px-3 py-3.5 text-muted-foreground">{r.teacher}</td>
                    <td className="px-3 py-3.5 text-muted-foreground">{r.date}</td>
                    <td className="px-3 py-3.5">
                      <Pill tone="muted"><Clock className="inline h-3 w-3 mr-1" />{r.duration}</Pill>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                          title="Share" onClick={() => setShareRec(r)}
                          className="grid h-8 w-8 place-items-center rounded-lg transition"
                          style={{ background: Q.teal20, color: Q.oceanTeal }}>
                          <Share2 className="h-4 w-4" />
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                          title="Edit" onClick={() => setEditRec(r)}
                          className="grid h-8 w-8 place-items-center rounded-lg transition"
                          style={{ background: "rgba(239,195,88,0.15)", color: Q.warmGold }}>
                          <Pencil className="h-4 w-4" />
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                          title="Delete" onClick={() => setDeleteRec(r)}
                          className="grid h-8 w-8 place-items-center rounded-lg transition"
                          style={{ background: Q.coral10, color: Q.coralOrange }}>
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
                {recordings.length === 0 && (
                  <tr><td colSpan={8} className="py-16 text-center" style={{ color: Q.mutedTeal }}>No recordings found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </motion.div>
 
      {/* ── Dialogs ── */}
      <SessionDetailDialog session={selectedSession} open={!!selectedSession} onClose={() => setSelectedSession(null)} />
      <NewSessionDialog open={newSessionOpen} onClose={() => setNewSessionOpen(false)} />
      <EditRecordingDialog
        rec={editRec}
        open={!!editRec}
        onClose={() => setEditRec(null)}
        onSave={(updated) => {
          setRecordings(prev => prev.map(r => r.id === updated.id ? updated : r));
          setEditRec(null);
        }}
      />
      <DeleteDialog
        title={deleteRec?.title ?? ""}
        open={!!deleteRec}
        onClose={() => setDeleteRec(null)}
        onConfirm={() => { setRecordings(prev => prev.filter(r => r.id !== deleteRec?.id)); setDeleteRec(null); }}
      />
      <ShareDialog rec={shareRec} open={!!shareRec} onClose={() => setShareRec(null)} />
    </DashboardLayout>
  );
}

export default Sessions;
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import {
  Video, FileText, Headphones, ListChecks, FileQuestion,
  CheckCircle2, XCircle, Bot, MessageSquare, Send, X,
  Calendar, User, BookOpen, GraduationCap, LayoutGrid, AlignLeft, Clock,
} from "lucide-react";
import { Button } from "../../components/ui-admin/button";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


// ─── Types ────────────────────────────────────────────────────────────────────

type AiTone = "green" | "yellow" | "red";

interface ContentItem {
  id: number;
  t: string;
  type: string;
  icon: React.ElementType;
  teacher: string;
  teacherTitle: string;
  ai: string;
  aiTone: AiTone;
  time: string;
  // detail fields
  description: string;
  createdAt: string;
  planning: string;
  module: string;
  classe: string;
  comments: Comment[];
}

interface Comment {
  id: number;
  author: string;
  text: string;
  timestamp: string;
}

interface Toast {
  msg: string;
  type: "approve" | "reject";
}

// ─── Initial data ─────────────────────────────────────────────────────────────

const INITIAL_ITEMS: ContentItem[] = [
  {
    id: 1, t: "Alphabet Lesson 4 — Letter ج", type: "Video", icon: Video,
    teacher: "Aïcha M.", teacherTitle: "Arabic Language Instructor",
    ai: "Safe", aiTone: "green", time: "12 min ago",
    description: "An interactive video lesson introducing the Arabic letter Jeem (ج), covering correct pronunciation, writing strokes, and usage examples in common words. Includes animated letter formation and guided repetition exercises.",
    createdAt: "June 4, 2026 — 10:22 AM",
    planning: "Week 4 — Unit 2: Arabic Alphabet",
    module: "Arabic Foundations",
    classe: "Beginners — Group A",
    comments: [],
  },
  {
    id: 2, t: "Tajweed Workbook — Level 2", type: "PDF", icon: FileText,
    teacher: "Omar K.", teacherTitle: "Quran & Tajweed Specialist",
    ai: "Review", aiTone: "yellow", time: "45 min ago",
    description: "A 24-page printable workbook covering Tajweed rules at level 2: Madd letters, Tanwin, and Noon Sakin rules. Includes fill-in exercises and highlighted Quranic verses for practice.",
    createdAt: "June 4, 2026 — 09:48 AM",
    planning: "Week 6 — Unit 3: Tajweed Rules",
    module: "Quran Recitation",
    classe: "Intermediate — Group B",
    comments: [],
  },
  {
    id: 3, t: "Recitation Surah Al-Fatiha", type: "Audio", icon: Headphones,
    teacher: "Hamza Z.", teacherTitle: "Quran Recitation Teacher",
    ai: "Safe", aiTone: "green", time: "1 hr ago",
    description: "A high-quality audio recording of Surah Al-Fatiha recited with full Tajweed. Designed for students to listen, imitate, and memorise. Accompanied by a timestamped PDF transcript.",
    createdAt: "June 4, 2026 — 09:05 AM",
    planning: "Week 2 — Unit 1: Short Surahs",
    module: "Hifz & Memorisation",
    classe: "All Levels — Group C",
    comments: [],
  },
  {
    id: 4, t: "Quiz — Vocabulary Unit 12", type: "Quiz", icon: FileQuestion,
    teacher: "Sara A.", teacherTitle: "Islamic Studies Teacher",
    ai: "Safe", aiTone: "green", time: "2 hr ago",
    description: "A 15-question multiple-choice quiz testing vocabulary from Unit 12: Islamic manners and daily supplications. Auto-graded with immediate feedback and a leaderboard at the end.",
    createdAt: "June 3, 2026 — 04:30 PM",
    planning: "Week 8 — Unit 12: Daily Vocabulary",
    module: "Islamic Studies",
    classe: "Elementary — Group D",
    comments: [],
  },
  {
    id: 5, t: "Homework — Letter Writing", type: "Homework", icon: ListChecks,
    teacher: "Karim H.", teacherTitle: "Calligraphy & Writing Coach",
    ai: "Risk", aiTone: "red", time: "3 hr ago",
    description: "A handwriting assignment requiring students to practise writing 6 Arabic letters in both isolated and connected forms. Students upload a photo of their completed sheet via the app.",
    createdAt: "June 3, 2026 — 02:15 PM",
    planning: "Week 3 — Unit 1: Letter Writing",
    module: "Arabic Writing",
    classe: "Beginners — Group A",
    comments: [],
  },
];

// ─── Detail Drawer ────────────────────────────────────────────────────────────

function DetailDrawer({
  item,
  onClose,
  onApprove,
  onReject,
}: {
  item: ContentItem;
  onClose: () => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
}) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const aiColors: Record<AiTone, string> = {
    green: "text-green-600 bg-green-50 border-green-200",
    yellow: "text-yellow-600 bg-yellow-50 border-yellow-200",
    red: "text-red-600 bg-red-50 border-red-200",
  };

  return (
    // Backdrop
    <motion.div
      key="backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Drawer panel — stop propagation so clicks inside don't close */}
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="absolute right-0 top-0 h-full w-full max-w-[520px] overflow-y-auto bg-background shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/60 bg-background/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal/10 text-teal">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{item.type}</p>
              <h2 className="text-base font-bold leading-tight">{item.t}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6">

          {/* AI Badge */}
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${aiColors[item.aiTone]}`}>
            <Bot className="h-3.5 w-3.5" />
            AI Safety: {item.ai}
          </div>

          {/* Description */}
          <section>
            <SectionLabel icon={AlignLeft} label="Description" />
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.description}</p>
          </section>

          {/* Meta grid */}
          <section className="grid grid-cols-2 gap-3">
            <MetaCard icon={User} label="Teacher" value={item.teacher} sub={item.teacherTitle} />
            <MetaCard icon={Calendar} label="Submitted" value={item.createdAt} />
            <MetaCard icon={LayoutGrid} label="Planning" value={item.planning} />
            <MetaCard icon={BookOpen} label="Module" value={item.module} />
            <MetaCard icon={GraduationCap} label="Class" value={item.classe} className="col-span-2" />
          </section>

          {/* Divider */}
          <div className="border-t border-border/50" />

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button
              size="sm"
              className="flex-1 rounded-full bg-red/10 text-red hover:bg-red/20"
              onClick={() => { onReject(item.id); onClose(); }}
            >
              <XCircle className="mr-1.5 h-4 w-4" /> Reject
            </Button>
            <Button
              size="sm"
              className="flex-1 rounded-full bg-green text-white hover:bg-green/90"
              onClick={() => { onApprove(item.id); onClose(); }}
            >
              <CheckCircle2 className="mr-1.5 h-4 w-4" /> Approve
            </Button>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

// small helpers inside drawer
function SectionLabel({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="h-3.5 w-3.5 text-teal" />
      <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  );
}

function MetaCard({ icon: Icon, label, value, sub, className = "" }: {
  icon: React.ElementType; label: string; value: string; sub?: string; className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border/60 bg-muted/30 px-4 py-3 ${className}`}>
      <div className="mb-1 flex items-center gap-1.5">
        <Icon className="h-3.5 w-3.5 text-teal" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      </div>
      <p className="text-sm font-semibold text-foreground">{value}</p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Pill({ tone, children }: { tone: "teal" | AiTone; children: React.ReactNode }) {
  const toneClasses: Record<"teal" | AiTone, string> = {
    teal: "border border-teal/20 bg-teal/10 text-teal",
    green: "border border-green-200 bg-green-50 text-green-700",
    yellow: "border border-yellow-200 bg-yellow-50 text-yellow-700",
    red: "border border-red-200 bg-red-50 text-red-700",
  };

  return (
    <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

// ─── Comment Panel ────────────────────────────────────────────────────────────

function CommentPanel({
  item,
  onClose,
  onAddComment,
}: {
  item: ContentItem;
  onClose: () => void;
  onAddComment: (id: number, text: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const submit = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddComment(item.id, trimmed);
    setDraft("");
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
    if (e.key === "Escape") onClose();
  };

  return (
    <motion.div
      key="comment-panel"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="overflow-hidden"
    >
      <div className="mt-3 rounded-xl border border-border/60 bg-muted/30 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Comments ({item.comments.length})
          </span>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {item.comments.length === 0 ? (
          <p className="mb-3 text-xs italic text-muted-foreground">No comments yet. Be the first.</p>
        ) : (
          <ul className="mb-3 max-h-40 space-y-2 overflow-y-auto pr-1">
            {item.comments.map(c => (
              <li key={c.id} className="rounded-lg bg-background/70 px-3 py-2 text-xs">
                <span className="font-semibold text-foreground">{c.author}</span>
                <span className="ml-2 text-muted-foreground">{c.timestamp}</span>
                <p className="mt-0.5 text-foreground/80">{c.text}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-2">
          <input
            ref={inputRef}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Write a comment… (Enter to send)"
            className="flex-1 rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-teal/40 transition"
          />
          <button
            onClick={submit}
            disabled={!draft.trim()}
            className="grid place-items-center rounded-lg bg-teal px-3 text-white hover:bg-teal/80 disabled:opacity-40 transition"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function ToastNotification({ toast }: { toast: Toast }) {
  return (
    <motion.div
      key="toast"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 60 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-xl ${
        toast.type === "approve" ? "bg-green-600" : "bg-red-500"
      }`}
    >
      {toast.type === "approve" ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
      {toast.msg}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function Content() {
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState<ContentItem[]>(INITIAL_ITEMS);
  const [toast, setToast] = useState<Toast | null>(null);
  const [openCommentId, setOpenCommentId] = useState<number | null>(null);
  const [detailItem, setDetailItem] = useState<ContentItem | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filters = ["All", "Video", "PDF", "Audio", "Quiz", "Homework"];
  const list = filter === "All" ? items : items.filter(i => i.type === filter);

  const showToast = (msg: string, type: "approve" | "reject") => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ msg, type });
    timerRef.current = setTimeout(() => setToast(null), 5000);
  };

  const handleApprove = (id: number) => {
    setItems(prev => prev.filter(v => v.id !== id));
    setOpenCommentId(null);
    setDetailItem(null);
    showToast("You approved this content", "approve");
  };

  const handleReject = (id: number) => {
    setItems(prev => prev.filter(v => v.id !== id));
    setOpenCommentId(null);
    setDetailItem(null);
    showToast("You rejected this content", "reject");
  };

  const toggleComment = (id: number) => setOpenCommentId(prev => (prev === id ? null : id));

  const handleAddComment = (id: number, text: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id !== id ? item : {
          ...item,
          comments: [
            ...item.comments,
            {
              id: Date.now(),
              author: "Admin",
              text,
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
          ],
        }
      )
    );
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <DashboardLayout title="Content Validation">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Pending", value: String(items.length), delta: 12, tone: "yellow" as const, icon: FileQuestion },
          { label: "Approved", value: "218", delta: 6.4, tone: "green" as const, icon: CheckCircle2 },
          { label: "Rejected", value: "12", delta: -3.1, tone: "red" as const, icon: XCircle },
          { label: "AI Detected", value: "4", delta: 1.2, tone: "teal" as const, icon: Bot },
        ].map(s => (
          <motion.div
            key={s.label}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <StatCard label={s.label} value={s.value} delta={s.delta} tone={s.tone} icon={s.icon} />
          </motion.div>
        ))}
      </div>

      {/* Content list */}
      <SectionCard className="mt-6">
        {/* Filters */}
        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === f ? "bg-teal text-white" : "bg-muted text-foreground hover:bg-muted/70"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-3">
            {list.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-6 text-center text-sm text-muted-foreground"
              >
                No content to review in this category.
              </motion.p>
            )}

            {list.map(it => (
              <motion.div
                key={it.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer rounded-2xl border border-border/70 p-4"
                onClick={() => setDetailItem(it)}
              >
                {/* Main row */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
                    <it.icon className="h-6 w-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-[15px] font-bold">{it.t}</h4>
                      <Pill tone="teal">{it.type}</Pill>
                      <Pill tone={it.aiTone}>
                        <Bot className="h-3 w-3" /> AI: {it.ai}
                      </Pill>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      by <span className="font-semibold text-foreground">{it.teacher}</span> · {it.time}
                      {it.comments.length > 0 && (
                        <span className="ml-2 inline-flex items-center gap-1 font-semibold text-teal">
                          <MessageSquare className="h-3 w-3" /> {it.comments.length}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions — stop propagation so clicks don't open the drawer */}
                  <div
                    className="flex flex-wrap gap-2"
                    onClick={e => e.stopPropagation()}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className={`rounded-full transition ${openCommentId === it.id ? "border-teal bg-teal/10 text-teal" : ""}`}
                      onClick={() => toggleComment(it.id)}
                    >
                      <MessageSquare className="mr-1.5 h-3.5 w-3.5" /> Comment
                    </Button>
                    <Button
                      size="sm"
                      className="rounded-full bg-red/10 text-red hover:bg-red/20"
                      onClick={() => handleReject(it.id)}
                    >
                      <XCircle className="mr-1.5 h-3.5 w-3.5" /> Reject
                    </Button>
                    <Button
                      size="sm"
                      className="rounded-full bg-green text-white hover:bg-green/90"
                      onClick={() => handleApprove(it.id)}
                    >
                      <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Approve
                    </Button>
                  </div>
                </div>

                {/* Comment panel */}
                <AnimatePresence>
                  {openCommentId === it.id && (
                    <div onClick={e => e.stopPropagation()}>
                      <CommentPanel
                        item={it}
                        onClose={() => setOpenCommentId(null)}
                        onAddComment={handleAddComment}
                      />
                    </div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </SectionCard>

      {/* Detail drawer */}
      <AnimatePresence>
        {detailItem && (
          <DetailDrawer
            item={detailItem}
            onClose={() => setDetailItem(null)}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && <ToastNotification toast={toast} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}

export default Content;

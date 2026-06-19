import { useMemo, useState } from "react";
import {
  SiteLayout,
  PageHero,
  Section,
} from "../components/qabas/SiteLayout";
import {
  CalendarOff,
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Timer,
  User,
  Video,
  Wifi,
  X,
  BookOpen,
  CalendarDays,
} from "lucide-react";

// ─── types ────────────────────────────────────────────────

type Session = {
  id: number;
  child: string;
  childId: string;
  subject: string;
  teacher: string;
  day: string;
  start: number;
  end: number;
  live: boolean;
  color: string;
};

// ─── mock data ────────────────────────────────────────────

const KIDS = [
  { id: "all", name: "All" },
  { id: "adam", name: "Adam" },
  { id: "lina", name: "Lina" },
  { id: "yasmine", name: "Yasmine" },
];

const SESSIONS: Session[] = [
  {
    id: 1,
    child: "Adam",
    childId: "adam",
    subject: "Quran Revision",
    teacher: "Ustadh Ahmed",
    day: "Mon",
    start: 9,
    end: 10,
    live: false,
    color: "#10878B",
  },
  {
    id: 2,
    child: "Lina",
    childId: "lina",
    subject: "Reading",
    teacher: "Mrs. Salma",
    day: "Tue",
    start: 14,
    end: 15,
    live: false,
    color: "#EFC358",
  },
  {
    id: 3,
    child: "Adam",
    childId: "adam",
    subject: "Tajwid",
    teacher: "Ustadh Bilal",
    day: "Wed",
    start: 17,
    end: 18,
    live: true,
    color: "#F26649",
  },
  {
    id: 4,
    child: "Yasmine",
    childId: "yasmine",
    subject: "Arabic",
    teacher: "Mrs. Aya",
    day: "Fri",
    start: 11,
    end: 12,
    live: false,
    color: "#4BBD97",
  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const DAY_LABELS: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
};

const DAY_SHORT: Record<string, string> = {
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
};

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const TODAY = "Wed";
const ROW_H = 72;

// ─── Session Detail Modal ─────────────────────────────────

function SessionDetailModal({
  session,
  onClose,
  onJoin,
}: {
  session: Session;
  onClose: () => void;
  onJoin: (s: Session) => void;
}) {
  const duration = session.end - session.start;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(11,60,73,0.45)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-[460px] mx-4 rounded-[32px] overflow-hidden"
        style={{ backgroundColor: "#F7FBFC" }}
      >
        {/* Header */}
        <div
          className="px-8 py-6 flex items-center justify-between"
          style={{ backgroundColor: "#CFE7E8" }}
        >
          <div className="relative inline-flex items-center">
            <div className="absolute top-[-22px] left-[-16px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[4px]  h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[10px] top-[1px]  h-[10px] w-[2px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h2
              style={{
                fontFamily: "Nunito",
                fontWeight: 900,
                fontSize: "22px",
                color: "#0B3C49",
                margin: 0,
              }}
            >
              Session Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/60 transition"
          >
            <X size={18} color="#0B3C49" />
          </button>
        </div>

        {/* Live badge */}
        {session.live && (
          <div className="px-8 pt-5">
            <span
              className="inline-flex items-center gap-2 text-[13px] font-black rounded-full px-4 py-2"
              style={{
                fontFamily: "Nunito",
                backgroundColor: "#FFF1ED",
                color: "#F26649",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#F26649] animate-pulse" />
              Live Now
            </span>
          </div>
        )}

        {/* Details */}
        <div className="px-8 py-6 flex flex-col gap-4">
          {[
            { icon: <BookOpen size={16} />, label: "Subject", value: session.subject },
            { icon: <User size={16} />, label: "Teacher", value: session.teacher },
            { icon: <User size={16} />, label: "Child", value: session.child },
            { icon: <CalendarDays size={16} />, label: "Day", value: DAY_LABELS[session.day] },
            { icon: <Clock size={16} />, label: "Time", value: `${session.start}:00 – ${session.end}:00` },
            { icon: <Timer size={16} />, label: "Duration", value: `${duration} hour${duration > 1 ? "s" : ""}` },
            { icon: <Video size={16} />, label: "Format", value: "Online – Live Video Session" },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex items-center gap-4">
              <div
                className="w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: "#EAF4F5", color: "#10878B" }}
              >
                {icon}
              </div>
              <div>
                <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "11px", color: "#8AABB0", marginBottom: "1px" }}>
                  {label}
                </p>
                <p style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: "15px", color: "#0B3C49" }}>
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className="flex gap-3 px-8 py-5 border-t"
          style={{ borderColor: "#D7E8EA" }}
        >
          <button
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl font-black text-[15px]"
            style={{
              fontFamily: "Nunito",
              backgroundColor: "#EAF4F5",
              color: "#0B3C49",
              border: "none",
              cursor: "pointer",
            }}
          >
            Close
          </button>
          <button
            onClick={() => { onClose(); onJoin(session); }}
            className="flex-1 h-12 rounded-2xl font-black text-[15px] flex items-center justify-center gap-2 hover:opacity-90 transition"
            style={{
              fontFamily: "Nunito",
              backgroundColor: session.live ? "#F26649" : "#EFC358",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            <Play size={15} />
            {session.live ? "Join Now" : "View Details"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Join Animation Overlay ───────────────────────────────

function JoinOverlay({
  session,
  onDone,
}: {
  session: Session;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<"connecting" | "joined">("connecting");

  useMemo(() => {
    const t1 = setTimeout(() => setPhase("joined"), 1800);
    const t2 = setTimeout(() => onDone(), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: "rgba(11,60,73,0.92)" }}
    >
      {phase === "connecting" ? (
        <>
          <div className="relative flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="absolute rounded-full border-2 border-[#EFC358] opacity-0"
                style={{
                  width: 80 + i * 48,
                  height: 80 + i * 48,
                  animation: `ripple 1.6s ease-out ${i * 0.4}s infinite`,
                }}
              />
            ))}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#EFC358" }}
            >
              <Wifi size={32} color="#fff" />
            </div>
          </div>
          <p style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "22px", color: "#fff" }}>
            Connecting…
          </p>
          <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "15px", color: "rgba(255,255,255,0.6)" }}>
            Joining {session.subject} with {session.teacher}
          </p>
        </>
      ) : (
        <>
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#4BBD97" }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M8 18l7 7 13-13"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "22px", color: "#fff" }}>
            You're in!
          </p>
          <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "15px", color: "rgba(255,255,255,0.6)" }}>
            {session.subject} • {session.teacher}
          </p>
        </>
      )}
      <style>{`
        @keyframes ripple {
          0%   { transform: scale(0.8); opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ─── Sidebar Session Card ─────────────────────────────────

function SessionCard({
  s,
  onJoin,
  onDetail,
}: {
  s: Session;
  onJoin: () => void;
  onDetail: () => void;
}) {
  return (
    <div
      className="flex gap-3 py-3 border-b last:border-0 cursor-pointer"
      style={{ borderColor: "#EEF4F4" }}
      onClick={s.live ? onJoin : onDetail}
    >
      {/* Dot */}
      <div className="pt-1 shrink-0">
        <span
          className="block w-2.5 h-2.5 rounded-full mt-0.5"
          style={{ backgroundColor: s.color }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "11px", color: "#8AABB0" }}>
          {s.start}:00 – {s.end}:00
        </p>
        <p style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "15px", color: "#0B3C49", marginTop: "1px" }}>
          {s.subject}
        </p>
        <p style={{ fontFamily: "Nunito", fontSize: "12px", color: "#8AABB0", marginTop: "1px" }}>
          {s.child}
        </p>
        <div
          className="inline-block mt-2 px-3 py-1 rounded-md text-[11px] font-bold w-full"
          style={{
            fontFamily: "Nunito",
            backgroundColor: `${s.color}18`,
            color: s.color,
            borderLeft: `3px solid ${s.color}`,
          }}
        >
          Baraem Qabas
        </div>
      </div>
    </div>
  );
}

// ─── Calendar Event ───────────────────────────────────────

function CalendarEvent({
  s,
  colIndex,
  totalCols,
  onClick,
}: {
  s: Session;
  colIndex: number;
  totalCols: number;
  onClick: () => void;
}) {
  const top = (s.start - 8) * ROW_H + 4;
  const height = (s.end - s.start) * ROW_H - 8;
  const left = `calc(64px + ${colIndex} * (100% - 64px) / ${totalCols} + 5px)`;
  const width = `calc((100% - 64px) / ${totalCols} - 10px)`;

  return (
    <div
      onClick={onClick}
      className="absolute rounded-2xl overflow-hidden cursor-pointer transition-all hover:brightness-95"
      style={{
        top,
        height,
        left,
        width,
        backgroundColor: `${s.color}20`,
        border: `1px solid ${s.color}40`,
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ backgroundColor: s.color }}
      />
      <div className="pl-3 pr-2 pt-2">
        {s.live && (
          <span
            className="inline-flex items-center gap-1 text-[9px] font-black rounded-full px-2 py-0.5 mb-1"
            style={{
              backgroundColor: "#F2664922",
              color: "#F26649",
              fontFamily: "Nunito",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F26649] animate-pulse" />
            LIVE
          </span>
        )}
        <p style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "12px", color: s.color, lineHeight: 1.3 }}>
          {s.subject}
        </p>
        <p style={{ fontFamily: "Nunito", fontSize: "10px", color: s.color, opacity: 0.75, marginTop: "2px" }}>
          {s.start}:00–{s.end}:00
        </p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────

export function PlanningPage() {
  const [view, setView] = useState<"Day" | "Week">("Week");
  const [selectedKid, setSelectedKid] = useState("all");
  const [weekOffset, setWeekOffset] = useState(0);
  const [detailSession, setDetailSession] = useState<Session | null>(null);
  const [joiningSession, setJoiningSession] = useState<Session | null>(null);

  const filtered = useMemo(
    () =>
      selectedKid === "all"
        ? SESSIONS
        : SESSIONS.filter((s) => s.childId === selectedKid),
    [selectedKid]
  );

  const todaySessions = filtered.filter((s) => s.day === TODAY);

  const baseDate = new Date(2025, 4, 25);
  const start = new Date(baseDate);
  start.setDate(start.getDate() + weekOffset * 7);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);

  const fmt = (d: Date) =>
    `${d.getDate()} ${d.toLocaleString("en-GB", { month: "short" })}`;

  const weekLabel = `Week of ${fmt(start)} – ${fmt(end)}`;

  const handleJoin = (s: Session) => setJoiningSession(s);

  return (
    <SiteLayout>

      {detailSession && (
        <SessionDetailModal
          session={detailSession}
          onClose={() => setDetailSession(null)}
          onJoin={(s) => { setDetailSession(null); handleJoin(s); }}
        />
      )}

      {joiningSession && (
        <JoinOverlay
          session={joiningSession}
          onDone={() => setJoiningSession(null)}
        />
      )}

      {/* ── Hero ── */}
      <PageHero eyebrow={undefined} title={undefined} subtitle={undefined}>
        <div
          className="flex flex-col items-center justify-center text-center w-full gap-4"
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#CFE7E8",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: "56px",
            paddingBottom: "48px",
          }}
        >

          {/* Spark + Title */}
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute top-[-7px] left-[-22px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[6px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[13px] top-[0px]  h-[13px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h1
              style={{
                fontFamily: "Nunito",
                fontWeight: 900,
                fontSize: "64px",
                lineHeight: "100%",
                color: "#0B3C49",
                margin: 0,
              }}
            >
              Schedule
            </h1>
          </div>

          <p
            style={{
              fontFamily: "Nunito",
              fontWeight: 800,
              fontSize: "24px",
              color: "#0B3C49",
              marginTop: "8px",
            }}
          >
            All your children's sessions at a glance
          </p>

          {/* CTA */}
          <div className="flex mt-2 justify-center">
            <button
              className="flex items-center gap-2 rounded-full px-10 py-4 hover:opacity-90 transition"
              style={{
                fontFamily: "Nunito",
                fontWeight: 700,
                fontSize: "19px",
                color: "#ffffff",
                backgroundColor: "#EFC358",
                border: "none",
                cursor: "pointer",
              }}
            >
              <Play size={20} color="#fff" />
              Join a Live Session
            </button>
          </div>

        </div>
      </PageHero>

      <Section>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row justify-between gap-4 mb-6">

          {/* Week navigator */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWeekOffset((o) => o - 1)}
              className="w-10 h-10 rounded-full flex items-center justify-center border transition hover:bg-[#EAF4F5]"
              style={{ backgroundColor: "#fff", borderColor: "#D7E8EA" }}
            >
              <ChevronLeft size={16} color="#0B3C49" />
            </button>
            <span
              className="rounded-full px-5 py-2 text-[13px] font-black"
              style={{ fontFamily: "Nunito", backgroundColor: "#CFE7E8", color: "#0B3C49" }}
            >
              {weekLabel}
            </span>
            <button
              onClick={() => setWeekOffset((o) => o + 1)}
              className="w-10 h-10 rounded-full flex items-center justify-center border transition hover:bg-[#EAF4F5]"
              style={{ backgroundColor: "#fff", borderColor: "#D7E8EA" }}
            >
              <ChevronRight size={16} color="#0B3C49" />
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <div
              className="rounded-full p-1 flex"
              style={{ backgroundColor: "#CFE7E8" }}
            >
              {(["Day", "Week"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="px-4 py-1.5 rounded-full text-[12px] font-black transition"
                  style={{
                    fontFamily: "Nunito",
                    backgroundColor: view === v ? "#10878B" : "transparent",
                    color: view === v ? "#fff" : "#0B3C49",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {v}
                </button>
              ))}
            </div>

            {KIDS.map((k) => (
              <button
                key={k.id}
                onClick={() => setSelectedKid(k.id)}
                className="px-4 py-2 rounded-full text-[12px] font-black transition"
                style={{
                  fontFamily: "Nunito",
                  backgroundColor: selectedKid === k.id ? "#10878B" : "#fff",
                  color: selectedKid === k.id ? "#fff" : "#0B3C49",
                  border: `1.5px solid ${selectedKid === k.id ? "#10878B" : "#D7E8EA"}`,
                  cursor: "pointer",
                }}
              >
                {k.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-5">

          {/* ── Sidebar ── */}
          <div
            className="rounded-[24px] p-5 flex flex-col h-fit"
            style={{ backgroundColor: "#fff", border: "1px solid #E4EEEE" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "20px", color: "#0B3C49" }}>
                Today's Schedule
              </h2>
              <span
                className="text-[11px] font-black rounded-full px-3 py-1.5"
                style={{
                  fontFamily: "Nunito",
                  backgroundColor: "#CFE7E8",
                  color: "#10878B",
                  letterSpacing: "0.03em",
                }}
              >
                {DAY_LABELS[TODAY].slice(0, 3).toUpperCase()} , 25 OCT
              </span>
            </div>

            <div className="flex flex-col">
              {todaySessions.length === 0 ? (
                <div className="text-center py-10" style={{ color: "#8AABB0" }}>
                  <CalendarOff size={28} style={{ margin: "0 auto 8px", opacity: 0.4 }} />
                  <p style={{ fontFamily: "Nunito", fontSize: "13px" }}>No sessions today</p>
                </div>
              ) : (
                todaySessions.map((s) => (
                  <SessionCard
                    key={s.id}
                    s={s}
                    onJoin={() => handleJoin(s)}
                    onDetail={() => setDetailSession(s)}
                  />
                ))
              )}
            </div>

            {todaySessions.length > 0 && (
              <button
                className="mt-5 w-full h-11 rounded-2xl font-black text-[14px] hover:opacity-90 transition"
                style={{
                  fontFamily: "Nunito",
                  backgroundColor: "#10878B",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                View All Sessions
              </button>
            )}
          </div>

          {/* ── Calendar ── */}
          <div
            className="rounded-[24px] overflow-hidden flex flex-col"
            style={{ border: "1px solid #E4EEEE", backgroundColor: "#fff" }}
          >
            {/* Day headers */}
            <div
              className="grid border-b"
              style={{
                gridTemplateColumns: "64px repeat(5, 1fr)",
                borderColor: "#E4EEEE",
                backgroundColor: "#fff",
              }}
            >
              <div className="flex items-center justify-center py-4">
                <Clock size={16} color="#10878B" />
              </div>

              {DAYS.map((d, i) => {
                const dayDate = new Date(start);
                dayDate.setDate(dayDate.getDate() + i);
                const isToday = d === TODAY;

                return (
                  <div
                    key={d}
                    className="text-center py-3 border-l flex flex-col items-center gap-0.5"
                    style={{ borderColor: "#E4EEEE" }}
                  >
                    <span
                      style={{
                        fontFamily: "Nunito",
                        fontWeight: 800,
                        fontSize: "11px",
                        color: isToday ? "#10878B" : "#8AABB0",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {DAY_SHORT[d]}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-black"
                      style={{
                        fontFamily: "Nunito",
                        backgroundColor: isToday ? "#10878B" : "transparent",
                        color: isToday ? "#fff" : "#0B3C49",
                      }}
                    >
                      {dayDate.getDate()}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Time grid */}
            <div className="relative overflow-y-auto" style={{ maxHeight: 520 }}>
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="grid border-b"
                  style={{
                    gridTemplateColumns: "64px repeat(5, 1fr)",
                    height: ROW_H,
                    borderColor: "#F0F7F7",
                  }}
                >
                  <div
                    className="text-right pr-3 pt-2 border-r text-[11px] font-bold"
                    style={{
                      borderColor: "#F0F7F7",
                      color: "#B0C8CC",
                      fontFamily: "Nunito",
                    }}
                  >
                    {h}:00
                  </div>
                  {DAYS.map((d) => (
                    <div
                      key={d}
                      className="border-l"
                      style={{
                        borderColor: "#F0F7F7",
                        backgroundColor: d === TODAY ? "#FAFEFE" : "transparent",
                      }}
                    />
                  ))}
                </div>
              ))}

              {/* Events layer */}
              <div className="absolute inset-0 pointer-events-none">
                {filtered.map((s) => (
                  <div
                    key={s.id}
                    className="pointer-events-auto absolute inset-0"
                  >
                    <CalendarEvent
                      s={s}
                      colIndex={DAYS.indexOf(s.day)}
                      totalCols={DAYS.length}
                      onClick={() => setDetailSession(s)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
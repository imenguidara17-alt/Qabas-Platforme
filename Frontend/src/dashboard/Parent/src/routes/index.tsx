import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  SiteLayout,
  PageHero,
  Section,
  SectionHeader,
} from "../components/qabas/SiteLayout";

import {
  Card,
  QLink,
  ProgressBar,
  Badge,
  QButton,
} from "../components/qabas/ui";

import {
  children,
  sessions,
  notifications,
} from "../lib/qabas-mock";

import {
  UserPlus,
  BookOpen,
  CalendarDays,
  MessageCircle,
  CreditCard,
  Users,
  TrendingUp,
  Wallet,
  ArrowRight,
  Bell,
  Play,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Mail,
  Clock,
  MapPin,
  Award,
} from "lucide-react";

export function Dashboard() {
  return (
    <SiteLayout>
      <div
        style={{
          backgroundColor: "#CFE7E8",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        className="relative overflow-hidden"
      >
        <PageHero
          eyebrow={undefined}
          title={null}
          subtitle={null}
        >
          <div className="flex flex-col items-center justify-center text-center w-full gap-4">

          {/* Spark icon + Title */}
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute top-[-7px] left-[-18px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[12px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[3px]  h-[12px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[12px] top-[0px]  h-[12px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h1
              style={{
                fontFamily: "Nunito",
                fontWeight: 900,
                fontSize: "64px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#0B3C49",
                margin: 0,
                marginTop: 3,
              }}
            >
              Hello Sarah
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "Nunito",
              fontWeight: 800,
              fontSize: "28px",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#0B3C49",
              marginTop: "8px",
              marginBottom: "0px",
            }}
          >
            Track your children's progress at a glance
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center items-center">

            {/* Enroll — golden pill */}
            <QLink
        to="/dashboard/parent/inscription"
        variant="primary"
        size="lg"
        className="!rounded-full !px-10 !py-4 !bg-[#EFC358] !border-0 !shadow-none hover:!bg-[#e0b040] flex items-center gap-2"
      >
        <BookOpen className="w-5 h-5 text-white shrink-0" />
        Enroll in a Program
      </QLink>
       {/* View Schedule — white circle + label */}
      <button
        className="flex items-center gap-3 bg-transparent border-0 cursor-pointer"
        onClick={() => {}}
      >
        <div className="w-14 h-14 rounded-full bg-white shadow-md grid place-items-center shrink-0">
          <CalendarDays className=" className=w-6 h-6 text-[#10878B]" /> 
        </div>
        <span
          style={{
            fontFamily: "Nunito",
            fontWeight: 900,
            fontSize: "19px",
            lineHeight: "120%",
            letterSpacing: "0%",
            color: "#10878B",
          }}
        >
          View Schedule
        </span>
      </button>
          </div>
        </div>
      </PageHero>

      {/* Stats */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", width: "100%" }}>

          {/* Enrolled Children — #4BBD97 */}
          <QLink to="/dashboard/parent/mes-enfants" className="block !p-0 !border-0 !bg-transparent">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                height: "180px",
                width: "100%",
                borderRadius: "20px",
                backgroundColor: "#4BBD97",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 12px 32px rgba(75, 189, 151, 0.45)",
                overflow: "hidden",
                position: "relative",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Users style={{ width: "20px", height: "20px", color: "#ffffff" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "18px", color: "#ffffff", lineHeight: "100%", marginBottom: "4px" }}>
                  Enrolled Children
                </h3>
                <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: "100%", marginBottom: "10px" }}>
                  Track all your kids in one place
                </p>
                <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "12px", color: "#ffffff", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  3 CHILDREN →
                </span>
              </div>
            </motion.div>
          </QLink>

          {/* Sessions This Week — #10878B */}
          <QLink to="/dashboard/parent/planning" className="block !p-0 !border-0 !bg-transparent">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                height: "180px",
                width: "100%",
                borderRadius: "20px",
                backgroundColor: "#10878B",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 12px 32px rgba(16, 135, 139, 0.45)",
                overflow: "hidden",
                position: "relative",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <CalendarDays style={{ width: "20px", height: "20px", color: "#ffffff" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "18px", color: "#ffffff", lineHeight: "100%", marginBottom: "4px" }}>
                  Sessions This Week
                </h3>
                <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: "100%", marginBottom: "10px" }}>
                  Live & upcoming classes
                </p>
                <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "12px", color: "#ffffff", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  8 SESSIONS →
                </span>
              </div>
            </motion.div>
          </QLink>

          {/* Average Progress — #F26649 */}
          <QLink to="/dashboard/parent/mes-enfants" className="block !p-0 !border-0 !bg-transparent">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                height: "180px",
                width: "100%",
                borderRadius: "20px",
                backgroundColor: "#F26649",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 12px 32px rgba(242, 102, 73, 0.45)",
                overflow: "hidden",
                position: "relative",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <TrendingUp style={{ width: "20px", height: "20px", color: "#ffffff" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "18px", color: "#ffffff", lineHeight: "100%", marginBottom: "4px" }}>
                  Average Progress
                </h3>
                <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: "100%", marginBottom: "10px" }}>
                  Overall learning advancement
                </p>
                <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "12px", color: "#ffffff", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  68% PROGRESS →
                </span>
              </div>
            </motion.div>
          </QLink>

          {/* Upcoming Payments — #EFC358 */}
          <QLink to="/dashboard/parent/paiements" className="block !p-0 !border-0 !bg-transparent">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                height: "180px",
                width: "100%",
                borderRadius: "20px",
                backgroundColor: "#EFC358",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 12px 32px rgba(239, 195, 88, 0.45)",
                overflow: "hidden",
                position: "relative",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Wallet style={{ width: "20px", height: "20px", color: "#ffffff" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "18px", color: "#ffffff", lineHeight: "100%", marginBottom: "4px" }}>
                  Upcoming Payments
                </h3>
                <p style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: "100%", marginBottom: "10px" }}>
                  Stay on top of your billing
                </p>
                <span style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: "12px", color: "#ffffff", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  $40 DUE →
                </span>
              </div>
            </motion.div>
          </QLink>

        </div>
      </Section>

      {/* Sessions */}
      <Section className="!pt-0">
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "650px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
          className="bg-[#F7EFD8] left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen px-10 mt-2"
        >

          {/* Top-left single arc */}
          <div style={{
            position: "absolute",
            top: "-80px",
            left: "-80px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            border: "28px solid #EFC35870",
            pointerEvents: "none",
          }} />

          {/* Bottom-right two overlapping circles */}
          <div style={{
            position: "absolute",
            bottom: "-90px",
            right: "-30px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            border: "28px solid #EFC35870",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute",
            bottom: "-30px",
            right: "-90px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            border: "28px solid #EFC35870",
            pointerEvents: "none",
          }} />

          {/* Content centered */}
          <div style={{ width: "100%", maxWidth: "960px", margin: "0 auto", padding: "48px 0" }}>
            <SectionHeader
              eyebrow={"planning"}
              title={
                <div className="flex items-center justify-center">
                  <span>Upcoming Sessions</span>
                  <QLink to="/dashboard/parent/planning" variant="ghost" size="sm" className="ml-auto flex items-center gap-1">
                    More <ArrowRight className="w-3 h-3" />
                  </QLink>
                </div>
              }
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
                marginTop: "40px",
              }}
            >
              {sessions.slice(0, 3).map((s, idx) => {
                const accentColors = ["#10878B", "#F26649", "#4BBD97"];
                const bgColors = ["#E8F5F5", "#FEF0EC", "#EAF7F2"];
                const accent = accentColors[idx % accentColors.length];
                const bg = bgColors[idx % bgColors.length];

                return (
                  <motion.div
                    key={s.id}
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "24px",
                      overflow: "hidden",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                      display: "flex",
                      flexDirection: "column",
                      cursor: "pointer",
                    }}
                  >
                    {/* Card top color band */}
                    <div
                      style={{
                        backgroundColor: bg,
                        padding: "24px 24px 20px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "16px",
                        position: "relative",
                      }}
                    >
                      {/* Left accent bar */}
                      <div style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        backgroundColor: accent,
                        borderRadius: "0 2px 2px 0",
                      }} />

                      {/* Icon circle */}
                      <div
                        style={{
                          width: "52px",
                          height: "52px",
                          borderRadius: "16px",
                          backgroundColor: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          boxShadow: `0 4px 12px ${accent}30`,
                        }}
                      >
                        <CalendarDays style={{ width: "24px", height: "24px", color: accent }} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3
                          style={{
                            fontFamily: "Nunito",
                            fontWeight: 800,
                            fontSize: "16px",
                            color: "#0B3C49",
                            margin: 0,
                            marginBottom: "4px",
                            lineHeight: "1.3",
                          }}
                        >
                          {s.title}
                        </h3>
                        <p
                          style={{
                            fontFamily: "Nunito",
                            fontWeight: 600,
                            fontSize: "13px",
                            color: "#68808A",
                            margin: 0,
                          }}
                        >
                          {s.child}
                        </p>
                      </div>

                      {s.live && (
                        <span
                          style={{
                            fontFamily: "Nunito",
                            fontWeight: 700,
                            fontSize: "11px",
                            color: "#F26649",
                            background: "rgba(242,102,73,0.12)",
                            borderRadius: "20px",
                            padding: "4px 10px",
                            flexShrink: 0,
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#F26649", display: "inline-block" }} />
                          LIVE
                        </span>
                      )}
                    </div>

                    {/* Card body */}
                    <div style={{ padding: "16px 24px 20px", flex: 1, display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <Clock style={{ width: "14px", height: "14px", color: "#68808A", flexShrink: 0 }} />
                          <span style={{ fontFamily: "Nunito", fontWeight: 600, fontSize: "13px", color: "#68808A" }}>
                            {s.date} · {s.time}
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <Users style={{ width: "14px", height: "14px", color: "#68808A", flexShrink: 0 }} />
                          <span style={{ fontFamily: "Nunito", fontWeight: 600, fontSize: "13px", color: "#68808A" }}>
                            {s.teacher}
                          </span>
                        </div>
                      </div>

                      <QButton
                        size="sm"
                        variant={s.live ? "primary" : "secondary"}
                        style={{
                          marginTop: "auto",
                          borderRadius: "12px",
                          width: "100%",
                          justifyContent: "center",
                          ...(s.live ? { backgroundColor: accent, borderColor: accent } : { borderColor: `${accent}50`, color: accent }),
                        }}
                      >
                        <Play className="w-3 h-3" />
                        {s.live ? "Join Now" : "View Details"}
                      </QButton>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </Section>

      {/* Children progress */}
<div className="px-4 md:px-6">
  <div className="grid gap-5 md:grid-cols-3">
    {[children[0], children[1], children[2]].map((child, index) => {
      const c =
        index === 0
          ? { ...child, name: "Lina", progress: 72, program: "Quran & Tajweed", lastActivity: "Last session: Surah Al-Fatiha review" }
          : index === 1
          ? { ...child, name: "Yassine", progress: 45, program: "Arabic Language", lastActivity: "Last session: Alphabet letters review" }
          : { ...child, name: "Adam", progress: 0, program: "Islamic Studies", lastActivity: "No sessions started yet" };

      const accent =
        c.progress >= 70 ? "#10878B" : c.progress >= 50 ? "#EFC358" : "#F26649";

      const badgeStyle =
        c.progress >= 70
          ? { bg: "#E1F5EE", color: "#0F6E56", label: "On Track" }
          : c.progress >= 50
          ? { bg: "#FAF0D7", color: "#85500B", label: "In Progress" }
          : { bg: "#F1EFE8", color: "#5F5E5A", label: "Draft" };

      const completion = Math.round((c.progress / 100) * 10);

      return (
        <div
          key={c.id}
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            overflow: "hidden",
            border: `1.5px solid ${accent}40`,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Card top */}
          <div
            style={{
              padding: "18px 18px 14px",
              borderLeft: `5px solid ${accent}`,
              background: "#ffffff",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "6px",
              }}
            >
              <span
                style={{
                  fontFamily: "Nunito",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: accent,
                  textTransform: "uppercase",
                }}
              >
                Child {index + 1}
              </span>
              <span
                style={{
                  fontFamily: "Nunito",
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: "20px",
                  background: badgeStyle.bg,
                  color: badgeStyle.color,
                }}
              >
                {badgeStyle.label}
              </span>
            </div>

            <p
              style={{
                fontFamily: "Nunito",
                fontWeight: 800,
                fontSize: "17px",
                color: "#0B3C49",
                margin: "0 0 12px",
              }}
            >
              {c.name}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                fontWeight: 700,
                color: "#68808A",
                marginBottom: "6px",
              }}
            >
              <span>Completion</span>
              <span style={{ color: accent }}>{completion}/10</span>
            </div>

            <div
              style={{
                height: "6px",
                background: "#E7EEF0",
                borderRadius: "99px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${c.progress}%`,
                  height: "100%",
                  background: accent,
                  borderRadius: "99px",
                  transition: "width 500ms ease",
                }}
              />
            </div>
          </div>

          {/* Card body */}
          <div
            style={{
              padding: "14px 18px 16px",
              borderTop: "1px solid #E7EEF0",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ display: "flex", gap: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#68808A" }}>
                <BookOpen style={{ width: "14px", height: "14px" }} />
                {c.program}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#68808A" }}>
                <Clock style={{ width: "14px", height: "14px" }} />
                10 Weeks
              </div>
            </div>

            <p style={{ fontFamily: "Nunito", fontSize: "12px", color: "#9aadba", fontWeight: 600, fontStyle: "italic", margin: 0 }}>
              {c.lastActivity}
            </p>

            <div style={{ display: "flex", gap: "8px" }}>
              <QLink to="/dashboard/parent/mes-enfants" size="sm" className="flex-1 rounded-full">
                <span
                  style={{
                    display: "inline-flex",
                    width: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    color: accent,
                    borderColor: accent,
                    border: `1px solid ${accent}`,
                    background: "transparent",
                    padding: "0.75rem 1rem",
                    borderRadius: "9999px",
                  }}
                >
                  + Add Lesson
                </span>
              </QLink>
              <QLink to="/dashboard/parent/mes-enfants" size="sm" className="flex-1 rounded-full">
                <span
                  style={{
                    display: "inline-flex",
                    width: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    background: accent,
                    color: "#fff",
                    borderColor: accent,
                    padding: "0.75rem 1rem",
                    borderRadius: "9999px",
                  }}
                >
                  View Profile
                </span>
              </QLink>
            </div>
          </div>
        </div>
      );
    })}
  </div>
</div>
      {/* Testimonials */}
      <TemoignageSection />

      {/* Newsletter */}
      <NewsletterSection />
    </div>
    </SiteLayout>
  );
}

// ─────────────────────────────────────────────
// StatCard
// ─────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  tone,
  to,
}: {
  icon: any;
  label: string;
  value: string;
  tone: "mint" | "beige" | "primary" | "coral" | "golden";
  to: string;
}) {
  const tones = {
    mint: "bg-mint",
    beige: "bg-beige",
    golden: "bg-golden",
    primary: "bg-primary text-white",
    coral: "bg-coral/15",
  };

  const iconColor = {
    mint: "text-primary",
    beige: "text-golden",
    golden: "text-golden",
    primary: "text-primary",
    coral: "text-coral",
  };

  return (
    <QLink to={to} variant="secondary" className="block w-full !p-0 !bg-transparent !border-0">
      <div className={`${tones[tone]} rounded-3xl p-5 qabas-shadow w-full hover:scale-[1.02] hover:-translate-y-1 transition-all duration-200 cursor-pointer`}>
        <div className="w-11 h-11 rounded-2xl bg-white grid place-items-center mb-3">
          <Icon className={`w-5 h-5 ${iconColor[tone]}`} />
        </div>
        <div className="text-3xl font-extrabold">{value}</div>
        <div className={`text-xs font-bold mt-1 ${tone === "primary" ? "text-white/80" : tone === "golden" ? "text-primary-dark" : "text-foreground/60"}`}>
          {label}
        </div>
      </div>
    </QLink>
  );
}

// ─────────────────────────────────────────────
// QuickAction
// ─────────────────────────────────────────────
function QuickAction({ to, icon: Icon, label, tone }: { to: string; icon: any; label: string; tone: string }) {
  return (
    <QLink to={to} variant="secondary" className="!rounded-3xl !justify-start !p-4 h-auto flex-col items-start gap-3 hover:!border-primary group">
      <div className={`w-11 h-11 rounded-2xl ${tone} grid place-items-center text-primary-dark group-hover:scale-105 transition-transform`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="font-extrabold text-left text-sm">{label}</span>
    </QLink>
  );
}

// ─────────────────────────────────────────────
// TemoignageSection
// ─────────────────────────────────────────────
function TemoignageSection() {
  const defaultTestimonials = [
    {
      name: "Sarah M.",
      country: "UK",
      text: "My child is finally excited to learn Arabic. Qabas made it fun and easy!",
      image: "/img/testimonial1.png",
    },
    {
      name: "Fatima K.",
      country: "Canada",
      text: "The sessions are engaging and my daughter looks forward to every class.",
      image: "/img/testimonial2.png",
    },
    {
      name: "Omar B.",
      country: "France",
      text: "Qabas stands out for its quality and care.",
      image: "/img/testimonial3.png",
    },
  ];

  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("qabas-testimonials");
        if (saved) {
          setTestimonials([...defaultTestimonials, ...JSON.parse(saved)]);
        }
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  const [i, setI] = useState(0);

  const next = () => setI((prev) => (prev + 1) % testimonials.length);
  const prev = () => setI((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[i];

  return (
    <Section className="pb-20">
      <div className="text-center mb-10">
        <p className="text-coral font-bold mb-2">Testimonials</p>
        <h2 className="text-[42px] font-extrabold">
          <span className="text-golden">Loved</span>{" "}
          <span className="text-primary-dark">by Kids,</span>{" "}
          <span className="text-golden">Trusted</span>{" "}
          <span className="text-primary-dark">by Parents</span>
        </h2>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button
          onClick={prev}
          className="w-14 h-14 rounded-full border-2 border-primary text-primary grid place-items-center hover:bg-primary hover:text-white transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative max-w-4xl w-full rounded-[32px] border-2 border-coral bg-white px-10 py-10 flex items-center gap-8 shadow-sm transition-all duration-500">
          <Quote className="absolute left-8 top-8 text-coral w-8 h-8" />
          <div className="flex-1">
            <p className="text-[18px] leading-9 text-primary-dark max-w-xl">{t.text}</p>
            <h3 className="mt-8 text-[34px] font-extrabold text-primary-dark">
              {t.name}
              <span className="text-xl"> ({t.country})</span>
            </h3>
          </div>
          <div className="shrink-0">
            {t.image ? (
              <img src={t.image} className="w-[150px] h-[150px] rounded-full object-cover border-[6px] border-coral" />
            ) : (
              <div className="w-[150px] h-[150px] rounded-full border-[6px] border-coral bg-mint grid place-items-center text-4xl font-bold text-primary">
                {t.name[0]}
              </div>
            )}
          </div>
          <Quote className="absolute right-10 bottom-8 text-coral w-8 h-8 rotate-180" />
        </div>

        <button
          onClick={next}
          className="w-14 h-14 rounded-full bg-primary text-white grid place-items-center hover:bg-primary-dark transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex justify-center gap-3 mt-7">
        {testimonials.map((_, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            className={`w-3 h-3 rounded-full transition ${k === i ? "bg-primary scale-125" : "bg-[#CFE4E6]"}`}
          />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <QLink to="/dashboard/parent/temoignages" variant="primary" size="lg" className="rounded-full px-8">
          Add Yours
        </QLink>
      </div>
    </Section>
  );
}

// ─────────────────────────────────────────────
// NewsletterSection
// ─────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [shake, setShake] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email || !email.includes("@")) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setSubscribed(true);
    console.log("Subscribed:", email);
  };

  return (
    <Section className="pb-20">
      <div className="relative overflow-hidden rounded-[48px] bg-[#F7E1AD] px-10 py-20 flex flex-col items-center text-center">
        <img className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-auto opacity-70" alt="" src="/images/Motif-Orange-Gauche.svg" />
        <img className="pointer-events-none absolute top-0 right-0 h-[300px] w-auto opacity-70" alt="" src="/images/Motif-Orange-Droite.svg" />

        <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
          <div className="flex items-center gap-1 mb-4">
            <img src="/img/sparke.svg" alt="icon" className="w-6 h-6 object-contain" />
            <span className="font-['Nunito'] font-[800] text-[14px] text-[#F26649] capitalize tracking-[0em]">newsletter</span>
          </div>

          <h2 className="text-[42px] font-extrabold text-[#065567] leading-[1.2]">
            Join Our Newsletter For Weekly{" "}
            <span className="text-[#EFC358]">Sparks of Wisdom</span>
          </h2>

          <p className="mt-6 max-w-[560px] text-lg text-[#065567]/70 leading-relaxed">
            Get parenting tips, free resources, and early access to new lessons delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="mt-10 flex items-center gap-3 bg-white/60 rounded-full px-8 py-4 border border-[#065567]/20">
              <div className="w-8 h-8 rounded-full bg-[#10878B] grid place-items-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l3.5 3.5L13 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-bold text-[#065567]">You're in! Check your inbox soon.</span>
            </div>
          ) : (
            <div className="mt-10 flex w-full max-w-[600px] flex-col items-center gap-3 sm:flex-row">
              <div className="relative flex-1 w-full">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#065567]/40 pointer-events-none" />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (shake) setShake(false); }}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  className={`h-14 w-full rounded-full pl-12 pr-6 bg-[#f9e7bc] border border-[#4a6e7533] text-[#065567] placeholder:text-[#065567]/40 focus:outline-none focus:ring-2 focus:ring-[#065567]/30 transition-all ${shake ? "animate-[shake_0.4s_ease]" : ""}`}
                  style={shake ? { animation: "shake 0.4s ease" } : {}}
                />
              </div>
              <QButton
                variant="primary"
                size="lg"
                className="h-14 rounded-full px-10 shrink-0 !bg-[#065567] hover:!bg-[#054557]"
                onClick={handleSubscribe}
              >
                Subscribe
              </QButton>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
      `}</style>
    </Section>
  );
}
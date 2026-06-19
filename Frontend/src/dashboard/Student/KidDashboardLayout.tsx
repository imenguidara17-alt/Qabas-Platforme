import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KidNavigation } from "./components/KidNavigation";
import { KidProgressBar } from "./components/KidProgressBar";
import { KidHomePage } from "./KidHomePage";
import { KidLearnPage } from "./KidLearnPage";
import { KidActivitiesPage } from "./KidActivitiesPage";
import { KidRewardsPage } from "./KidRewardsPage";
import { KidProfilePage } from "./KidProfilePage";
import { dashboardNavItems } from "./data";
import { useKid } from "../../context/KidContext";

const pageComponents = {
  home: KidHomePage,
  learn: KidLearnPage,
  activities: KidActivitiesPage,
  rewards: KidRewardsPage,
  profile: KidProfilePage,
} as const;

type PageKey = keyof typeof pageComponents;

const pageTitles: Record<PageKey, { emoji: string; title: string; subtitle: string }> = {
  home:       { emoji: "🌟", title: "My Dashboard",   subtitle: "Ready for today's adventure?" },
  learn:      { emoji: "📖", title: "My Lessons",     subtitle: "Choose a module and start learning" },
  activities: { emoji: "⚡", title: "Activities",     subtitle: "Quizzes, challenges and more!" },
  rewards:    { emoji: "🏆", title: "My Rewards",     subtitle: "Your badges and achievements" },
  profile:    { emoji: "👤", title: "My Profile",     subtitle: "Stats and upcoming sessions" },
};

export const KidDashboardLayout = (): JSX.Element => {
  const [activePage, setActivePage] = useState<PageKey>("home");
  const ActivePage = pageComponents[activePage];
  const { selectedChild } = useKid();
  const page = pageTitles[activePage];

  const initial = selectedChild?.name?.[0]?.toUpperCase() ?? "Q";
  const progress = selectedChild?.progress ?? 72;

  return (
    <div className="min-h-screen bg-[#EFF9FA] font-['Nunito']">

      {/* ── Desktop Layout ──────────────────────────────────────────── */}
      <div className="hidden xl:flex min-h-screen">

        {/* Sidebar */}
        <aside className="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col bg-white border-r border-[#E6F4F5] shadow-[4px_0_24px_rgba(6,85,103,0.06)]">

          {/* Brand */}
          <div className="flex items-center justify-center px-6 pt-7 pb-5">
            <img
              src="/images/logo_multicolore.svg"
              alt="Qabas"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Kid Avatar */}
          <div className="mx-4 rounded-3xl bg-gradient-to-br from-[#10878b] to-[#065567] p-5">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black text-white backdrop-blur-sm shadow-inner"
              >
                {initial}
              </motion.div>
              <div className="min-w-0">
                <p className="truncate text-base font-black text-white">{selectedChild?.name ?? "Learner"}</p>
                <p className="text-xs font-semibold text-white/70">{selectedChild?.program ?? "Bareem Qabas"}</p>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-white/80">
                <span>Level progress</span>
                <span className="text-[#efc358]">{progress}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/20">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }}
                  className="h-2.5 rounded-full bg-[#efc358] shadow-[0_2px_8px_rgba(239,195,88,0.5)]"
                />
              </div>
            </div>
          </div>

          {/* XP Badge Row */}
          <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
            {[
              { label: "XP", value: "820", color: "bg-[#EEF9F9] text-[#10878b]" },
              { label: "Stars", value: "47",  color: "bg-[#FFF9EC] text-[#B8860B]" },
              { label: "Streak", value: "6d",  color: "bg-[#FFF0ED] text-[#f26649]" },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.color} rounded-2xl p-2.5 text-center`}>
                <p className="text-base font-black">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-wide opacity-70">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 pt-5">
            <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9BBEC4]">Menu</p>
            <KidNavigation activePage={activePage} onChange={setActivePage} items={dashboardNavItems} />
          </div>

          {/* Footer */}
          <div className="p-4">
            <div className="rounded-2xl bg-[#FFF9EC] p-4">
              <p className="text-xs font-bold text-[#B8860B]">Daily goal</p>
              <p className="mt-1 text-sm font-black text-[#065567]">1 lesson done ✅</p>
              <KidProgressBar value={100} color="bg-[#efc358]" height="h-2" showLabel={false} />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {/* Top bar */}
          <header className="sticky top-0 z-20 border-b border-[#E6F4F5] bg-[#EFF9FA]/90 px-8 py-4 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-black text-[#065567]">
                  {page.emoji} {page.title}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-[#4A7D88]">{page.subtitle}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-2xl bg-[#FFF9EC] px-4 py-2">
                  <span className="text-lg">⭐</span>
                  <span className="text-sm font-black text-[#B8860B]">820 XP</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActivePage("profile")}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10878b] text-white font-black text-lg shadow-[0_4px_12px_rgba(16,135,139,0.3)]"
                >
                  {initial}
                </motion.button>
              </div>
            </div>
          </header>

          <div className="p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <ActivePage onNavigate={setActivePage} />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* ── Mobile Layout ────────────────────────────────────────────── */}
      <div className="xl:hidden">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-40 border-b border-[#E6F4F5] bg-white/95 px-4 py-3 backdrop-blur-md shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/images/logo_multicolore.svg" alt="Qabas" className="h-8 w-auto object-contain" />
              <p className="text-base font-black text-[#065567]">{page.emoji} {page.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-xl bg-[#FFF9EC] px-3 py-1.5">
                <span className="text-sm">⭐</span>
                <span className="text-xs font-black text-[#B8860B]">820 XP</span>
              </div>
              <button
                onClick={() => setActivePage("profile")}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#10878b] text-white font-black text-sm"
              >
                {initial}
              </button>
            </div>
          </div>
        </header>

        <div className="px-4 py-4 pb-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <ActivePage onNavigate={setActivePage} />
            </motion.div>
          </AnimatePresence>
        </div>

        <KidNavigation activePage={activePage} onChange={setActivePage} items={dashboardNavItems} />
      </div>
    </div>
  );
};

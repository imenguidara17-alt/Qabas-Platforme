import { motion } from "framer-motion";
import { cn } from "../../../lib/utils";
import type { DashboardNavItem } from "../data";

interface KidNavigationProps {
  activePage: string;
  onChange: (value: DashboardNavItem["id"]) => void;
  items: DashboardNavItem[];
}

const navColors: Record<string, { active: string; glow: string }> = {
  home:       { active: "bg-[#10878b]", glow: "shadow-[0_6px_20px_rgba(16,135,139,0.35)]" },
  learn:      { active: "bg-[#efc358]", glow: "shadow-[0_6px_20px_rgba(239,195,88,0.4)]"  },
  activities: { active: "bg-[#f26649]", glow: "shadow-[0_6px_20px_rgba(242,102,73,0.35)]" },
  rewards:    { active: "bg-[#7C5CBF]", glow: "shadow-[0_6px_20px_rgba(124,92,191,0.35)]" },
  profile:    { active: "bg-[#065567]", glow: "shadow-[0_6px_20px_rgba(6,85,103,0.35)]"   },
};

export const KidNavigation = ({ activePage, onChange, items }: KidNavigationProps): JSX.Element => {
  return (
    <>
      {/* Desktop vertical sidebar nav */}
      <nav className="hidden xl:flex flex-col gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = activePage === item.id;
          const colors = navColors[item.id] ?? navColors.home;
          return (
            <motion.button
              key={item.id}
              onClick={() => onChange(item.id)}
              whileHover={{ x: selected ? 0 : 4 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-left font-bold text-sm transition-all",
                selected
                  ? `${colors.active} ${colors.glow} text-white`
                  : "text-[#4A7D88] hover:bg-[#E6F4F5] hover:text-[#065567]"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
              <span>{item.label}</span>
              {selected && (
                <motion.div
                  layoutId="nav-pill"
                  className="ml-auto h-2 w-2 rounded-full bg-white/60"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Mobile bottom bar */}
      <nav className="xl:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#E6F4F5] bg-white px-2 pb-safe">
        <div className="grid grid-cols-5 gap-1 py-2">
          {items.map((item) => {
            const Icon = item.icon;
            const selected = activePage === item.id;
            const colors = navColors[item.id] ?? navColors.home;
            return (
              <motion.button
                key={item.id}
                onClick={() => onChange(item.id)}
                whileTap={{ scale: 0.88 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="flex flex-col items-center gap-1 rounded-2xl py-2 px-1"
              >
                <motion.div
                  animate={selected ? { scale: 1.15 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-2xl transition-all",
                    selected ? `${colors.active} ${colors.glow} text-white` : "text-[#9BBEC4]"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
                <span
                  className={cn(
                    "text-[10px] font-bold leading-none",
                    selected ? "text-[#065567]" : "text-[#9BBEC4]"
                  )}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

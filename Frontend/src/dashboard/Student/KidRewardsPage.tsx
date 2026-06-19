import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { KidProgressBar } from "./components/KidProgressBar";
import { rewards, rewardBadges } from "./data";

interface Props {
  onNavigate?: (page: "home" | "learn" | "activities" | "rewards" | "profile") => void;
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  visible: (i: number) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { type: "spring", stiffness: 100, damping: 18, delay: i * 0.08 },
  }),
};

const badgeColors = [
  { bg: "bg-gradient-to-br from-[#efc358] to-[#d4a500]", ring: "ring-[#efc358]/30", shadow: "shadow-[0_8px_24px_rgba(239,195,88,0.4)]" },
  { bg: "bg-gradient-to-br from-[#10878b] to-[#065567]",  ring: "ring-[#10878b]/30",  shadow: "shadow-[0_8px_24px_rgba(16,135,139,0.4)]"  },
  { bg: "bg-gradient-to-br from-[#f26649] to-[#c94422]",  ring: "ring-[#f26649]/30",  shadow: "shadow-[0_8px_24px_rgba(242,102,73,0.4)]"  },
];

export const KidRewardsPage = ({ onNavigate: _onNavigate }: Props): JSX.Element => {
  return (
    <div className="space-y-5">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="rounded-[24px] bg-white p-5 border border-[#E6F4F5] shadow-sm"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9BBEC4]">Rewards</p>
            <h2 className="mt-1 text-2xl font-black text-[#065567]">My badge collection 🏆</h2>
            <p className="mt-1 text-sm text-[#4A7D88]">Unlock more badges by completing lessons!</p>
          </div>
          <div className="flex gap-2 self-start">
            <div className="rounded-2xl bg-[#FFF9EC] px-4 py-3 text-center">
              <p className="text-2xl font-black text-[#B8860B]">820</p>
              <p className="text-xs font-bold text-[#B8860B]/70">Total XP</p>
            </div>
            <div className="rounded-2xl bg-[#E6F4F5] px-4 py-3 text-center">
              <p className="text-2xl font-black text-[#10878b]">7</p>
              <p className="text-xs font-bold text-[#10878b]/70">Badges</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Badge grid */}
      <div>
        <h3 className="mb-3 font-black text-[#065567]">My badges</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {rewardBadges.map((badge, i) => {
            const color = badgeColors[i % badgeColors.length];
            return (
              <motion.div
                key={badge.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={badge.earned ? { y: -6 } : {}}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`rounded-[22px] bg-white border border-[#E6F4F5] p-6 text-center shadow-sm ${badge.earned ? "hover:shadow-[0_12px_28px_rgba(6,85,103,0.1)]" : "opacity-60"}`}
              >
                <div className="relative mx-auto w-fit">
                  <motion.div
                    initial={badge.earned ? { rotate: -8 } : {}}
                    animate={badge.earned ? { rotate: 0 } : {}}
                    transition={{ type: "spring", stiffness: 200, damping: 12, delay: i * 0.1 + 0.2 }}
                    className={`flex h-20 w-20 items-center justify-center rounded-full ${badge.earned ? `${color.bg} ${color.shadow} ring-4 ${color.ring}` : "bg-[#E6F4F5]"} text-3xl`}
                  >
                    {badge.earned ? (
                      <badge.Icon className="h-10 w-10 text-white" />
                    ) : (
                      <Lock className="h-8 w-8 text-[#C8D8DB]" />
                    )}
                  </motion.div>
                  {badge.earned && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, delay: i * 0.1 + 0.4 }}
                      className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#efc358] text-sm shadow-sm"
                    >
                      ✓
                    </motion.div>
                  )}
                </div>
                <h3 className="mt-4 font-black text-[#065567]">{badge.title}</h3>
                <p className="mt-1 text-xs text-[#4A7D88]">{badge.subtitle}</p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className={`rounded-xl px-3 py-1 text-xs font-bold ${badge.earned ? "bg-[#E6F4F5] text-[#10878b]" : "bg-[#F5F5F5] text-[#9BBEC4]"}`}>
                    {badge.xp}
                  </span>
                  {badge.earned && (
                    <span className="rounded-xl bg-[#FFF9EC] px-2.5 py-1 text-xs font-bold text-[#B8860B]">
                      Earned ✅
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Goals */}
      <div>
        <h3 className="mb-3 font-black text-[#065567]">My goals</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {rewards.map((reward, i) => (
            <motion.div
              key={reward.title}
              custom={i + 3}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="rounded-[22px] bg-white border border-[#E6F4F5] p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-[#065567] truncate">{reward.title}</h3>
                  <p className="mt-1 text-sm text-[#4A7D88]">{reward.description}</p>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: i * 0.1 + 0.3 }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10878b] text-white font-black text-base shadow-[0_4px_12px_rgba(16,135,139,0.3)]"
                >
                  {reward.progress}%
                </motion.div>
              </div>
              <div className="mt-4">
                <KidProgressBar value={reward.progress} color={i === 0 ? "bg-[#efc358]" : "bg-[#10878b]"} />
              </div>
              <div className="mt-3 rounded-2xl bg-[#E6F4F5] px-4 py-3 text-sm font-semibold text-[#065567]">
                {reward.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Next reward teaser */}
      <motion.div
        custom={5}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="rounded-[24px] bg-gradient-to-br from-[#065567] to-[#0b3c49] p-6 shadow-[0_12px_30px_rgba(6,85,103,0.25)]"
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#efc358]/20 text-3xl"
          >
            🌟
          </motion.div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Next reward</p>
            <h3 className="mt-0.5 text-lg font-black text-white">Golden Quran Explorer</h3>
            <p className="mt-0.5 text-sm text-white/60">Just 180 XP away from unlocking a new badge!</p>
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-white/60">
            <span>Progress to next badge</span>
            <span className="text-[#efc358]">820 / 1000 XP</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "82%" }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.5 }}
              className="h-3 rounded-full bg-gradient-to-r from-[#efc358] to-[#f0a500] shadow-[0_2px_8px_rgba(239,195,88,0.5)]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

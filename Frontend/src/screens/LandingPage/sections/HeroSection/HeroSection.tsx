"use client";

import { ArrowRightIcon, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../../components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 20 },
  },
};

export const HeroSection = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#CFE7E8] font-['Nunito'] overflow-hidden relative">
      <div className="mx-auto max-w-[1440px] w-full min-h-[540px] lg:min-h-[600px] grid grid-cols-1 lg:grid-cols-2 items-center px-6 sm:px-12 md:px-16 lg:px-[100px] pt-28 lg:pt-20 pb-0">

        {/* ── LEFT: text content ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1 flex flex-col items-start justify-center text-left pb-10 lg:pb-16 z-10"
        >
          {/* Sparks decoration */}
          <motion.div variants={itemVariants} className="flex items-center -mb-2 -ml-8">
            <div className="relative h-10 w-10 shrink-0">
              <span className="absolute left-[2px]  top-[20px] h-[22px] w-[4px] rotate-[-70deg] rounded-full bg-[#efc358]" />
              <span className="absolute left-[13px] top-[6px]  h-[22px] w-[4px] rotate-[-38deg] rounded-full bg-[#efc358]" />
              <span className="absolute left-[26px] top-[0px]  h-[22px] w-[4px] rotate-[6deg]   rounded-full bg-[#efc358]" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-[#065567] text-[34px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-[900] leading-[1.15] tracking-tight"
          >
            Where Little Hearts
            <br />
            Learn the Language of
            <br />
            the Quran
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-5 text-[#4A7D88] text-[15px] sm:text-[16px] font-[600] max-w-[460px] leading-relaxed"
          >
            Qabas helps expatriate children aged 3–12 stay connected to
            Arabic and the Quran through live, joyful, and structured
            lessons from home
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            {/* Primary button */}
            <motion.div
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 15 } }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-[#efc358] shadow-[0_6px_20px_rgba(239,195,88,0.35)]"
            >
              <Button
                type="button"
                onClick={() => navigate("/about")}
                className="h-14 rounded-full bg-transparent px-9 text-[17px] font-[800] text-white hover:bg-transparent border-none shadow-none flex items-center gap-2 cursor-pointer"
              >
                <span>Start The Journey</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="flex items-center"
                >
                  <ArrowRightIcon className="h-5 w-5 stroke-[2.5]" />
                </motion.span>
              </Button>
            </motion.div>

            {/* Watch Demo */}
            <button
              type="button"
              className="group inline-flex items-center gap-3 rounded-full text-left transition-all"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] group-hover:bg-gray-50 transition-colors">
                <Play className="h-5 w-5 fill-[#10878b] text-[#10878b] ml-0.5" strokeWidth={0} />
              </span>
              <span className="text-[16px] font-[800] text-[#065567] tracking-wide group-hover:text-[#10878b] transition-colors">
                Watch Demo
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* ── RIGHT: illustration ── */}
        <div className="order-1 lg:order-2 relative flex items-end justify-center lg:justify-end w-full h-[320px] sm:h-[400px] lg:h-[600px]">

          {/* Circle blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 18, delay: 0.15 }}
            className="absolute right-[-40px] lg:right-[-60px] bottom-0 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle at 60% 50%, rgba(16,135,139,0.45) 0%, rgba(207,231,232,0.6) 55%, transparent 75%)",
            }}
          />

          {/* Girl image */}
          <motion.img
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.35 }}
            src="/images/hero-girl.png"
            alt="Child holding a Quran book"
            className="relative z-10 h-full w-auto object-contain object-bottom max-w-[280px] sm:max-w-[380px] lg:max-w-none drop-shadow-[0_8px_24px_rgba(6,85,103,0.06)]"
          />
        </div>

      </div>
    </section>
  );
};

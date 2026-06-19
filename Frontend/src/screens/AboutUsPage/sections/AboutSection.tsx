import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "../../../components/ui/badge";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 75, damping: 20, delay },
  },
});

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 65, damping: 20, delay: 0.1 },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 65, damping: 20, delay: 0.2 },
  },
};

export const AboutSection = (): JSX.Element => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });

  return (
    <section
      id="about-section"
      ref={ref}
      className="relative w-full bg-white flex items-center justify-center py-16 lg:py-0"
      style={{ minHeight: "628px" }}
    >
      <div className="mx-auto w-full max-w-[1437px] px-5 sm:px-8 md:px-12 lg:px-[100px] flex flex-col lg:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-[80px] xl:gap-[121px]">

        {/* ── Left: text ── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-start max-w-[580px] z-10"
        >
          {/* Sparks + label */}
          <motion.div
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative mb-4 pt-6"
          >
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg]   rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[13px] sm:text-[14px] lg:text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              About
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={fadeUp(0.25)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative font-heading-heading-1 text-[26px] sm:text-[34px] md:text-[40px] lg:text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] text-[#065567] leading-[1.15]"
          >
            A Modern Way to <br />
            <span className="relative inline-block">
              Learn Arabic &amp; Quran
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.55 }}
                className="absolute -bottom-3 left-0 w-full h-3"
                viewBox="0 0 400 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 10C60 3 150 3 240 5C310 7 370 10 398 10"
                  stroke="#EFC358"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.5 }}
                />
              </motion.svg>
            </span>
          </motion.h2>

          <div style={{ height: "clamp(20px, 4vw, 53px)" }} aria-hidden="true" />

          {/* Body text */}
          <motion.p
            variants={fadeUp(0.38)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="font-body-body text-[15px] sm:text-[16px] lg:text-[18px] leading-[1.7] lg:leading-[1.8] text-tealed mb-8 lg:mb-10 [font-family:'Noto Sans Arabic',sans-serif]"
          >
            Qabas is an interactive e-learning platform designed for children aged 3 to 12
            living abroad. We help them learn Arabic and Quran in a fun, structured, and
            meaningful way so they stay connected to their roots.
          </motion.p>

          {/* Badge */}
          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Badge className="flex items-center gap-2 bg-[#CFE7E8] hover:bg-[#CFE7E8] border-none rounded-full px-5 py-3 shadow-none">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#10878B]">
                <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill="currentColor" />
              </svg>
              <span className="text-[#10878B] font-extrabold text-[15px] [font-family:'Nunito',sans-serif]">
                For Kids Aged 3 - 12
              </span>
            </Badge>
          </motion.div>
        </motion.div>

        {/* ── Right: image ── */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative w-full lg:w-1/2 flex justify-center items-center min-h-[300px] sm:min-h-[400px] lg:min-h-[550px]"
        >
          {/* Blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
            className="absolute inset-0 z-0 flex items-center justify-center"
          >
            <div className="w-[115%] h-[115%] bg-[#FFF9E5] rounded-full blur-[100px] opacity-70 scale-110" />
            <img
              src="/images/yellow-blob.png"
              alt=""
              className="w-full h-auto object-contain pointer-events-none drop-shadow-xl"
            />
          </motion.div>

          {/* Girl image */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.3 }}
            className="relative z-10 w-full max-w-[550px]"
          >
            <img
              src="/images/about-girl.svg"
              alt="Kid learning Arabic with Qabas"
              className="w-full h-auto object-contain pointer-events-none drop-shadow-xl"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;

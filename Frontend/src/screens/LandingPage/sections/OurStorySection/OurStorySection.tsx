import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRightIcon } from "lucide-react";

const storyParagraphs = [
  "Qabas was born from a simple truth: Arabic and Quran should never feel foreign to a child even when home is far away. We created a platform where language lives, and identity grows.",
  "Every lesson, every teacher, every moment is crafted to make your child feel proud of where they come from.",
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80, damping: 20, delay },
  },
});

const fadeLeft = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 60, damping: 20, delay: 0.1 },
  },
};

export const OurStorySection = (): JSX.Element => {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });

  return (
    <section className="relative mt-[81.5px] w-full bg-white overflow-hidden">
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1438px] grid-cols-1 items-center gap-10 px-6 py-10 md:px-10 lg:grid-cols-[minmax(320px,620px)_minmax(320px,621px)] lg:gap-[70px] lg:px-[22px] lg:py-[17px]"
      >
        {/* ── Left: image ── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex justify-center lg:justify-start"
        >
          <div className="relative w-full max-w-[620px]">
            {/* Decorative soft blob behind the photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
              className="pointer-events-none absolute -bottom-6 -left-6 h-[85%] w-[85%] rounded-full bg-[#CFE7E8]/40 blur-3xl"
            />
            <motion.img
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.15 }}
              className="relative h-auto w-full object-contain"
              alt="Mother and child learning together"
              src="/images/story-photo.png"
            />
          </div>
        </motion.div>

        {/* ── Right: text ── */}
        <article className="flex max-w-[621px] flex-col items-start justify-center">

          {/* Sparks + label */}
          <motion.header
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-4 flex items-end gap-2"
          >
            <div className="relative h-10 w-2 shrink-0 mb-0.5">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
            </div>
            <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
              Our Story
            </p>
          </motion.header>

          {/* Title */}
          <motion.h2
            variants={fadeUp(0.3)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-[570px] font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[var(--heading-heading-2-line-height)] tracking-[var(--heading-heading-2-letter-spacing)] [font-style:var(--heading-heading-2-font-style)]"
          >
            <span className="text-[#065567]">A New Way to Connect Kids to Their </span>
            <span className="text-[#efc358]">Language &amp; Faith</span>
          </motion.h2>

          {/* Paragraphs — staggered */}
          <div className="mt-6 max-w-[621px] space-y-4 [font-family:'Noto_Sans_Arabic',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-[#0b3c49]">
            {storyParagraphs.map((paragraph, i) => (
              <motion.p
                key={paragraph}
                variants={fadeUp(0.42 + i * 0.12)}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="text-justify"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Animated accent line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={isInView ? { width: 64, opacity: 1 } : { width: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.65 }}
            className="mt-6 h-1 rounded-full bg-[#efc358]"
          />

          {/* Button */}
          <motion.div
            variants={fadeUp(0.72)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 15 } }}
            whileTap={{ scale: 0.95, transition: { type: "spring", stiffness: 400, damping: 15 } }}
            className="mt-8 rounded-full bg-[#10878b] shadow-[0px_4px_14px_rgba(16,135,139,0.3)]"
          >
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="flex items-center gap-2 rounded-full px-[30px] py-[13px] [font-family:'Nunito',Helvetica] text-[17px] font-extrabold text-white cursor-pointer"
            >
              <span>Discover Our Story</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                className="flex items-center"
              >
                <ArrowRightIcon className="h-5 w-5 stroke-[2.5]" />
              </motion.span>
            </button>
          </motion.div>

        </article>
      </div>
    </section>
  );
};

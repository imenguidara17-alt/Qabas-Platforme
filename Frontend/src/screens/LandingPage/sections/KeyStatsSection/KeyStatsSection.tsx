import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";
import { Card, CardContent } from "../../../../components/ui/card";

const stats = [
  { value: "200+", label: "Happy kids" },
  { value: "15+", label: "Expert Teacher" },
  { value: "30+", label: "Programs" },
  { value: "50+", label: "Hours of Learning" },
];

function parseStatValue(value: string): { target: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  return match
    ? { target: parseInt(match[1], 10), suffix: match[2] }
    : { target: 0, suffix: "" };
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const { target, suffix } = parseStatValue(value);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 80, damping: 18 }}
      className="flex min-w-0 flex-col items-center justify-center text-center"
    >
      <h3 className="mt-[-1.00px] font-display text-[42px] font-[number:var(--display-font-weight)] leading-[var(--display-line-height)] tracking-[var(--display-letter-spacing)] text-[#065567] [font-style:var(--display-font-style)] sm:text-[52px] md:text-[58px] lg:text-[length:var(--display-font-size)]">
        {count}{suffix}
      </h3>
      <p className="font-heading-heading-4 text-[16px] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#0b3c49] [font-style:var(--heading-heading-4-font-style)] sm:text-[18px] md:text-[20px] lg:text-[length:var(--heading-heading-4-font-size)]">
        {label}
      </p>
    </motion.article>
  );
}

export const KeyStatsSection = (): JSX.Element => {
  return (
    <section className="mt-[30px] w-full px-3 sm:px-4 md:px-[38px]">
      <Card className="relative w-full overflow-hidden rounded-[40px] border-0 bg-sand-cream shadow-none">
        <CardContent className="relative px-6 py-7 sm:px-8 sm:py-9 md:px-12 md:py-[41px] lg:px-16">
          <div className="grid grid-cols-2 gap-y-6 sm:gap-y-8 md:grid-cols-4 md:gap-x-8 lg:gap-x-14 xl:gap-x-20">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 80, damping: 18, delay: i * 0.1 }}
              >
                <AnimatedStat value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </div>
          <img
            className="pointer-events-none absolute right-0 top-0 h-[86px] w-[198px] object-contain"
            alt="Motif"
            src="/images/teal-swirl.svg"
          />
        </CardContent>
      </Card>
    </section>
  );
};

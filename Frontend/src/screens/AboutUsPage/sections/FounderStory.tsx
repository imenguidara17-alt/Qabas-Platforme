import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "../../../components/ui/card";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 75, damping: 20, delay },
  },
});

export const FounderStory = (): JSX.Element => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 24 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.05 }}
        >
          <Card className="overflow-hidden rounded-[32px] sm:rounded-[48px] lg:rounded-[60px] border-0 bg-sand-cream shadow-none">
            <CardContent className="flex flex-col items-stretch p-0 lg:flex-row lg:pl-[61px]">

              {/* ── Left: text ── */}
              <div className="flex flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:py-24 lg:pr-10">
                <div className="flex flex-col items-start gap-5 sm:gap-6 lg:gap-8">

                  {/* Sparks + tagline */}
                  <motion.div
                    variants={fadeUp(0.18)}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="relative mb-1 pt-6"
                  >
                    <div className="absolute top-4 left-[-15px] flex h-5 w-6 pointer-events-none">
                      <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
                      <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
                      <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg]   rounded-full bg-secondary-coral" />
                    </div>
                    <span className="font-heading-heading-4 text-[12px] sm:text-[14px] lg:text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] text-secondary-coral">
                      The Story Behind Qabas
                    </span>
                  </motion.div>

                  {/* Quote title */}
                  <motion.h2
                    variants={fadeUp(0.28)}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="font-heading-heading-2 text-[20px] sm:text-[26px] md:text-[32px] lg:text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[1.25] lg:leading-[var(--heading-heading-2-line-height)] text-[#065567]"
                  >
                    " Making the Quran the light of{" "}
                    <br className="hidden sm:inline" />
                    every child's heart. "
                  </motion.h2>

                  {/* Body paragraphs — staggered */}
                  <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-tealed/90 text-[13px] sm:text-[15px] lg:text-[length:var(--body-body-1-font-size)] font-[number:var(--body-body-1-font-weight)] leading-[1.7] lg:leading-[var(--body-body-1-line-height)]">
                    {[
                      "As a parent living in the diaspora, I struggled to find engaging and relatable resources to teach my children Arabic and the Quran. Traditional methods often felt rigid, and I could see my kids losing interest.",
                      "I realized that if we wanted our children to love their faith, we had to teach it in a way that resonated with them through joy, stories, and play. That realization was the seed for Qabas.",
                      "Today, our goal remains simple: lighting their path with knowledge and love.",
                    ].map((text, i) => (
                      <motion.p
                        key={i}
                        variants={fadeUp(0.38 + i * 0.1)}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                      >
                        {text}
                      </motion.p>
                    ))}
                  </div>

                  {/* Founder info */}
                  <motion.div
                    variants={fadeUp(0.68)}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="mt-2 sm:mt-4 flex items-center gap-3 sm:gap-4"
                  >
                    {/* Accent bar */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={isInView ? { height: 40, opacity: 1 } : {}}
                      transition={{ duration: 0.5, ease: "easeOut", delay: 0.72 }}
                      className="w-1 rounded-full bg-secondary-coral shrink-0 lg:h-[48px]"
                    />
                    <div>
                      <p className="font-heading-heading-3 text-tealed text-[16px] sm:text-[20px] lg:text-[length:var(--heading-heading-3-font-size)] font-[number:var(--heading-heading-3-font-weight)] leading-tight">
                        Zeineb ELKEFI
                      </p>
                      <p className="font-heading-heading-4 mt-0.5 text-[12px] sm:text-[14px] lg:text-xl font-medium text-slategray">
                        Founder & CEO Qabas
                      </p>
                    </div>
                  </motion.div>

                </div>
              </div>

              {/* ── Right: image ── */}
              <div className="relative flex flex-1 items-end justify-center overflow-hidden pt-8 sm:pt-10 lg:pt-20 max-h-[300px] sm:max-h-[400px] lg:max-h-none">
                {/* Blob */}
                <motion.img
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 0.4, scale: 1 } : {}}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                  className="absolute bottom-0 right-0 z-0 w-[115%] max-w-none translate-x-[10%] translate-y-[10%] object-contain"
                  src="/images/Vector-Blob.png"
                  alt=""
                />
                {/* Founder photo */}
                <motion.img
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.25 }}
                  className="relative z-10 h-full w-auto max-w-[75%] sm:max-w-[85%] object-contain object-bottom"
                  src="/images/Founder.png"
                  alt="Zeineb ELKEFI"
                />
              </div>

            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default FounderStory;

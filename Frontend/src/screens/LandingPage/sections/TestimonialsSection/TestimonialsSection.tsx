import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    quote: "My child is finally excited to learn Arabic. Qabas made it fun and easy!",
    author: "Sarah M. (UK)",
    image: "/images/testimonial-sarah.jpg",
    openingQuote: "/-.svg",
    closingQuote: "/--1.svg",
  },
  {
    quote: "The structured lessons helped my son build real confidence in reading the Quran. The teachers are wonderful.",
    author: "Ahmed K. (France)",
    image: "/images/testimonial-ahmed.jpg",
    openingQuote: "/-.svg",
    closingQuote: "/--1.svg",
  },
  {
    quote: "We love the interactive activities! My daughter looks forward to every session — she's already reading short surahs.",
    author: "Fatima Z. (Canada)",
    image: "/images/testimonial-fatma.jpg",
    openingQuote: "/-.svg",
    closingQuote: "/--1.svg",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 260, damping: 28 },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    transition: { duration: 0.2 },
  }),
};

export const TestimonialsSection = (): JSX.Element => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    const index = (current - 1 + testimonials.length) % testimonials.length;
    setDirection(-1);
    setCurrent(index);
  };

  const next = () => {
    const index = (current + 1) % testimonials.length;
    setDirection(1);
    setCurrent(index);
  };

  const testimonial = testimonials[current];

  return (
    <section className="relative mt-20 w-full bg-white py-20">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="mb-4 flex items-end gap-2"
        >
          <div className="relative h-10 w-2 shrink-0 mb-0.5">
            <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
          </div>
          <div className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
            Testimonials
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.08 }}
          className="mb-12 text-center font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[var(--heading-heading-1-line-height)] tracking-[var(--heading-heading-1-letter-spacing)] [font-style:var(--heading-heading-1-font-style)] max-md:text-4xl"
        >
          <span className="text-[#efc358]">Loved </span>
          <span className="text-[#065567]">by Kids</span>
          <span className="text-[#0b3c49]">, </span>
          <span className="text-[#efc358]">Trusted </span>
          <span className="text-[#065567]">by Parents</span>
        </motion.h2>

        <div className="flex w-full items-center justify-between gap-4 lg:gap-6">
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={prev}
              className="h-16 w-16 shrink-0 rounded-full border-[#0b3c49]/30 bg-white text-tealed hover:bg-sky-teal/30 hover:text-tealed"
              aria-label="Previous testimonial"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </Button>
          </motion.div>

          <div className="w-full max-w-[1007px] overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <Card className="w-full rounded-[18px] border-2 border-[#e9a998] bg-white shadow-none">
                  <CardContent className="p-6 sm:p-8 md:p-10">
                    <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-center">
                      <div className="order-2 flex w-full flex-1 md:order-1">
                        <article className="relative w-full max-w-[569px]">
                          <Quote className="mb-4 h-8 w-8 rotate-180 text-[#f26649] opacity-80" strokeWidth={2} />
                          <p className="mb-8 max-w-[530px] [font-family:'Noto_Sans_Arabic',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-tealed">
                            {testimonial.quote}
                          </p>
                          <div className="flex items-end justify-between gap-4">
                            <p className="font-heading-heading-3 text-[length:var(--heading-heading-3-font-size)] font-[number:var(--heading-heading-3-font-weight)] leading-[var(--heading-heading-3-line-height)] tracking-[var(--heading-heading-3-letter-spacing)] text-tealed [font-style:var(--heading-heading-3-font-style)]">
                              {testimonial.author}
                            </p>
                            <Quote className="h-6 w-6 text-[#f26649] opacity-60" strokeWidth={2} />
                          </div>
                        </article>
                      </div>
                      <div className="order-1 flex shrink-0 items-center justify-center md:order-2">
                        <div className="h-[180px] w-[180px] overflow-hidden rounded-full border-[5px] border-[#f26649] shadow-[0_8px_24px_rgba(242,102,73,0.2)]">
                          <img
                            className="h-full w-full object-cover object-top"
                            alt={testimonial.author}
                            src={testimonial.image}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <Button
              type="button"
              size="icon"
              onClick={next}
              className="h-16 w-16 shrink-0 rounded-full bg-primry-ocean text-white hover:bg-primry-ocean/90"
              aria-label="Next testimonial"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>

        <div className="mt-8 inline-flex items-center gap-2.5 p-2.5">
          {testimonials.map((_, index) => (
            <motion.button
              key={`dot-${index}`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={index === current ? "true" : "false"}
              animate={{ width: index === current ? 28 : 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`h-3 rounded-md ${index === current ? "bg-primry-ocean" : "bg-sky-teal"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

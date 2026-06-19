"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

interface ReviewData {
  id: number;
  stars: number;
  name: string;
  age: string;
  text: string;
  avatar: string;
}

const reviewsData: ReviewData[] = [
  {
    id: 1,
    stars: 5,
    name: "Sami",
    age: "8 Years Old",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Sami",
    text: "I love learning Arabic with the games here! It feels like an adventure every single day — I never want to stop.",
  },
  {
    id: 2,
    stars: 5,
    name: "Lina",
    age: "6 Years Old",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Lina",
    text: "The stories are so beautiful. I can now read my first words all by myself and I feel very proud!",
  },
  {
    id: 3,
    stars: 5,
    name: "Youssef",
    age: "10 Years Old",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Youssef",
    text: "The learning path is super clear. I earn badges while learning Quran and that keeps me really motivated.",
  },
  {
    id: 4,
    stars: 4,
    name: "Amine",
    age: "7 Years Old",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Amine",
    text: "The live sessions with my teacher are my favorite — she always makes us laugh while we learn together!",
  },
];

interface Props {
  program?: any;
  handleTab?: (id: string) => void;
}

export const ProgramReviewSection: React.FC<Props> = (_props) => {
  const [currentIndex, setCurrentIndex] = useState(1);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);

  return (
    <section id="reviews" className="scroll-mt-24 py-12 sm:py-20 px-2 sm:px-8 bg-white overflow-hidden w-full flex flex-col items-center">
      <div className="max-w-7xl w-full mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="relative h-14 w-2 shrink-0">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em] ">
              Testimonials
            </span>
          </div>

          <h2 className="max-w-3xl font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[1.2] max-[1024px]:text-[36px] max-[640px]:text-[24px]">
            What Kids Love About This Program
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-between w-full max-w-7xl mx-auto h-[460px] sm:h-[520px] px-2 sm:px-4">

          {/* Left arrow */}
          <button
            onClick={handlePrev}
            className="z-30 flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-white border border-[#10878B] text-[#10878B] shadow-md transition-all duration-300 hover:bg-[#10878B]/5 hover:scale-105 active:scale-95 select-none"
            aria-label="Previous"
          >
            <ChevronLeft className="stroke-[2.5] pr-0.5 h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Cards */}
          <div className="relative flex items-center justify-center flex-1 h-full overflow-visible mx-2 sm:mx-6">
            {reviewsData.map((item, index) => {
              const position = (index - currentIndex + reviewsData.length) % reviewsData.length;

              let xOffset = 0;
              let scale = 0.82;
              let zIndex = 0;
              let opacity = 0;

              if (position === 0) {
                xOffset = 0; scale = 1.15; zIndex = 20; opacity = 1;
              } else if (position === 1) {
                xOffset = 480; scale = 0.82; zIndex = 10; opacity = 0.35;
              } else if (position === reviewsData.length - 1) {
                xOffset = -480; scale = 0.82; zIndex = 10; opacity = 0.35;
              }

              if (typeof window !== "undefined") {
                if (window.innerWidth < 768) {
                  if (position === 1) xOffset = 200;
                  if (position === reviewsData.length - 1) xOffset = -200;
                } else if (window.innerWidth < 1024) {
                  if (position === 1) xOffset = 340;
                  if (position === reviewsData.length - 1) xOffset = -340;
                }
              }

              return (
                <motion.div
                  key={item.id}
                  animate={{ x: xOffset, scale, opacity }}
                  transition={{ type: "spring", stiffness: 180, damping: 24, opacity: { duration: 0.3 } }}
                  style={{ zIndex }}
                  className={`absolute p-5 sm:p-10 rounded-[28px] sm:rounded-[44px] bg-[#CFE7E8] text-[#065567] flex flex-col justify-between w-[250px] sm:w-[420px] md:w-[500px] min-h-[300px] sm:min-h-[300px] shadow-[0_12px_40px_rgb(6,85,103,0.03)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(6,85,103,0.07)]
                    ${position !== 0 ? "max-md:opacity-0 max-md:pointer-events-none" : ""}
                  `}
                >
                  <div className="w-full text-left">
                    {/* Stars */}
                    <div className="flex gap-1 mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`sm:h-5 sm:w-5 h-4 w-4 ${i < item.stars ? "fill-[#EFC358] text-[#EFC358]" : "fill-[#4A7D88]/20 text-[#4A7D88]/20"}`}
                        />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="font-body-body font-normal text-[#065567] leading-relaxed text-[14px] sm:text-[18px]">
                      "{item.text}"
                    </p>
                  </div>

                  {/* Avatar + quote mark */}
                  <div className="flex items-center justify-between mt-4 sm:mt-6 w-full">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white/60 border border-white/80 shrink-0">
                        <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-heading-heading-4 text-[14px] sm:text-[19px] font-bold text-[#065567] leading-tight">
                          {item.name}
                        </span>
                        <span className="text-[11px] sm:text-[13px] text-[#4A7D88] font-medium mt-0.5">
                          {item.age}
                        </span>
                      </div>
                    </div>

                    <span className="text-[44px] sm:text-[64px] font-serif leading-none select-none text-[#f26649] h-6 flex items-center pt-4 sm:pt-5 pr-1">
                      "
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right arrow */}
          <button
            onClick={handleNext}
            className="z-30 flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#10878B] text-white shadow-[0_4px_14px_rgba(16,135,139,0.3)] transition-all duration-300 hover:bg-[#0d6d70] hover:scale-105 active:scale-95 select-none"
            aria-label="Next"
          >
            <ChevronRight className="stroke-[2.5] pl-0.5 h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center items-center gap-2.5 mt-6">
          {reviewsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-7 bg-[#10878B]" : "w-2.5 bg-[#CFE7E8]"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProgramReviewSection;

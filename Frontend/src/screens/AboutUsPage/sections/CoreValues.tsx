import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "../../../components/ui/card";

interface ValueProps {
  icon: string;
  title: string;
  description: string | React.ReactNode;
}

const values: ValueProps[] = [
  {
    icon: "/images/transmission.png",
    title: "Transmission",
    description: (
      <>
        Passing language and
        <br />
        culture to the next generation.
      </>
    ),
  },
  {
    icon: "/images/trust.png",
    title: "Trust",
    description: (
      <>
        A safe and reliable
        <br />
        environment for every child.
      </>
    ),
  },
  {
    icon: "/images/jouyful.png",
    title: "Joyful Learning",
    description: (
      <>
        Learning through
        <br />
        fun and engaging experiences.
      </>
    ),
  },
  {
    icon: "/images/authenticity.png",
    title: "Authenticity",
    description: (
      <>
        Staying true to
        <br />
        language, culture, and values.
      </>
    ),
  },
];

export const CoreValues: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F7EFD8] py-24 px-6 lg:px-[75px] flex justify-center">
      
      {/* ===== MOTIF TOP LEFT ===== */}
      <img
        src="/images/Motif-Gauche-Jaune.svg"
        alt=""
        className="absolute top-0 left-8 -translate-x-[10%] -translate-y-[8%] w-[220px] md:w-[300px] lg:w-[380px] opacity-80 pointer-events-none select-none z-0"
      />

      {/* ===== MOTIF BOTTOM RIGHT ===== */}
      <img
        src="/images/Motif-Droite-Jaune.svg"
        alt=""
        className="absolute bottom-0 right-0 translate-x-[8%] translate-y-[8%] w-[220px] md:w-[300px] lg:w-[380px] opacity-80 pointer-events-none select-none z-0"
      />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 w-full max-w-[1440px]">
        
        {/* ===== TITLE ===== */}
        <h2 className="text-center text-[22px] sm:text-[28px] md:text-[36px] lg:text-[48px] font-[900] text-[#065567] mb-10 sm:mb-14 lg:mb-20 font-['Nunito',sans-serif]">
          Our Core Values
        </h2>

        {/* ===== VALUES GRID ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-[30px] gap-y-8 sm:gap-y-10 lg:gap-y-14">
          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
            >
              <Card className="border-0 bg-transparent shadow-none">
                <CardContent className="p-0 flex flex-col items-center text-center">
                  
                  {/* ===== ICON CIRCLE ===== */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-[115px] lg:h-[115px] mb-4 sm:mb-6 lg:mb-8 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]" />
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="relative z-10 w-7 h-7 sm:w-9 sm:h-9 lg:w-12 lg:h-12 object-contain"
                    />
                  </div>

                  <h3 className="text-[14px] sm:text-[17px] lg:text-[22px] font-bold text-[#065567] mb-2 sm:mb-3 lg:mb-4 font-['Nunito',sans-serif]">
                    {item.title}
                  </h3>

                  <p className="max-w-[260px] text-[12px] sm:text-[14px] lg:text-[17px] leading-[1.7] lg:leading-[30px] text-[#3F6F78] font-normal font-['Noto_Sans_Arabic',sans-serif]">
                    {item.description}
                  </p>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
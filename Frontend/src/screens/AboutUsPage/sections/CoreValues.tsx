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
      
      {/* ===== MOTIF TOP LEFT (Gauche) ===== */}
      <img
        src="/images/Motif-Gauche-Jaune.svg"
        alt="décoratif"
        className="
          absolute
          top-0
          left-0
          /* On réduit la translation pour qu'il reste plus proche du bord */
          -translate-x-[20%]
          -translate-y-[20%]
          w-[260px]
          md:w-[340px]
          lg:w-[480px]
          opacity-70
          pointer-events-none
          select-none
          z-0
        "
      />

      {/* ===== MOTIF BOTTOM RIGHT (Droite) ===== */}
      <img
        src="/images/Motif-Droite-Jaune.svg"
        alt="décoratif"
        className="
          absolute
          bottom-0
          right-0
          /* On réduit la translation pour qu'il reste plus proche du bord */
          translate-x-[20%]
          translate-y-[20%]
          w-[260px]
          md:w-[340px]
          lg:w-[480px]
          opacity-70
          pointer-events-none
          select-none
          z-0
        "
      />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 w-full max-w-[1440px]">
        
        {/* ===== TITLE ===== */}
        <h2 className="text-center text-[34px] md:text-[42px] lg:text-[48px] font-[900] text-[#065567] mb-20 font-['Nunito',sans-serif]">
          Our Core Values
        </h2>

        {/* ===== VALUES GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px] gap-y-14">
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
                  <div className="relative w-[115px] h-[115px] mb-8 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]" />
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="relative z-10 w-12 h-12 object-contain"
                    />
                  </div>

                  {/* ===== TITLE ===== */}
                  <h3 className="text-[22px] font-bold text-[#065567] mb-4 font-['Nunito',sans-serif]">
                    {item.title}
                  </h3>

                  {/* ===== DESCRIPTION ===== */}
                  <p className="max-w-[260px] text-[17px] leading-[30px] text-[#3F6F78] font-normal font-['Noto_Sans_Arabic',sans-serif]">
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
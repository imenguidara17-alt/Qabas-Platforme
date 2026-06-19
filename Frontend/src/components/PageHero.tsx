import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface PageHeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onButtonClick?: () => void;
}

export const PageHero = ({ title, subtitle, buttonText, onButtonClick }: PageHeroProps): JSX.Element => {
  return (
    <div className="w-full bg-[#CFE7E8] font-['Nunito'] overflow-hidden">
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 pt-20 pb-24 flex flex-col items-center text-center">

        {/* Sparks + title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
          className="relative mb-3 pt-6 select-none"
        >
          <div className="absolute top-4 left-[-18px] pointer-events-none">
            <span className="absolute left-[0px]  top-[10px] h-[12px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
            <span className="absolute left-[5px]  top-[3px]  h-[12px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
            <span className="absolute left-[12px] top-[0px]  h-[12px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
          </div>

          <h1 className="font-['Nunito'] text-[44px] md:text-[56px] font-[900] text-[#065567] tracking-tight leading-none">
            {title}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.22 }}
          className="font-['Nunito'] text-[22px] md:text-[30px] font-[800] text-[#065567] mt-2 mb-10 max-w-2xl leading-snug"
        >
          {subtitle}
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.34 }}
          whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 15 } }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={onButtonClick}
            style={{ backgroundColor: "#EFC358" }}
            className="text-white font-[800] text-[18px] h-14 px-10 rounded-full shadow-[0_6px_20px_rgba(239,195,88,0.35)] border-none flex items-center gap-2 hover:opacity-90 transition-opacity active:scale-95"
          >
            {buttonText}
            <ArrowRight size={20} className="stroke-[2.5]" />
          </Button>
        </motion.div>

      </section>
    </div>
  );
};

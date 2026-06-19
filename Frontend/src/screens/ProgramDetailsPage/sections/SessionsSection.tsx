"use client";
import { motion } from "framer-motion";
import { Video, Clock, User } from "lucide-react";

interface Props {
  program?: any;
  handleTab?: (id: string) => void;
}

interface SessionItem {
  id: number;
  day: string;
  time: string;
  tz: string;
  type: string;
  teacher: string;
  duration: string;
  bgColor: string;
  borderColor: string;
  iconBgColor: string;
  textColor: string;
}

const sessionsData: SessionItem[] = [
  {
    id: 1,
    day: "Friday",
    time: "4:00 PM",
    tz: "GMT",
    type: "Live Lesson",
    teacher: "M.Ahmed",
    duration: "20 min",
    bgColor: "bg-[#CFE7E8]", 
    borderColor: "border-[#10878B]",
    iconBgColor: "text-[#10878B]",
    textColor: "text-[#065567]",
  },
  {
    id: 2,
    day: "Saturday",
    time: "4:00 PM",
    tz: "GMT",
    type: "Practice & Activities",
    teacher: "M.Ahmed",
    duration: "20 min",
    bgColor: "bg-[#CFE7E8]", 
    borderColor: "border-[#10878B]",
    iconBgColor: "text-[#10878B]",
    textColor: "text-[#065567]",
  },
  {
    id: 3,
    day: "Monday",
    time: "4:00 PM",
    tz: "GMT",
    type: "Live Lesson",
    teacher: "M.Fatima",
    duration: "20 min",
    bgColor: "bg-[#F7EFD8]", 
    borderColor: "border-[#EFC358]",
    iconBgColor: "text-[#E9C46A]",
    textColor: "text-[#664D11]",
  },
  {
    id: 4,
    day: "Wednesday",
    time: "4:00 PM",
    tz: "GMT",
    type: "Practice & Activities",
    teacher: "M.Fatima",
    duration: "20 min",
    bgColor: "bg-[#F7EFD8]", 
    borderColor: "border-[#EFC358]",
    iconBgColor: "text-[#E9C46A]",
    textColor: "text-[#664D11]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export const SessionsSection = (_props: Props): JSX.Element => {
  return (
    <section id="sessions" className="scroll-mt-24">
      
      {/* --- EN-TÊTE ÉTINCELLE (SPARK DESIGN SYSTEM) --- */}
      <div className="relative mb-6 pt-6 inline-block">
        <div className="absolute top-3 left-[-10px] flex h-5 w-6 pointer-events-none select-none">
          <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
          <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
        </div>
        <h2 className="font-['Nunito'] text-[22px] font-[700] text-[#f26649] tracking-[0.15em] leading-none ">
          Sessions
        </h2>
      </div>

      {/* Remplacement de text-tealed par la vraie couleur du design system */}
      <p className="max-w-4xl font-['Noto_Sans_Arabic'] text-[18px] font-normal leading-[1.75] text-tealed">
        Each week includes two live sessions plus guided practice activities. A gentle balance of teacher-led interaction and independent play helps young learners stay motivated without pressure.
      </p>

      {/* --- LISTE DES SESSIONS ANIMÉE --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-8 space-y-4"
      >
        {sessionsData.map((session) => (
          <motion.div
            key={session.id}
            variants={itemVariants}
            whileHover={{ scale: 1.005, transition: { duration: 0.2 } }}
            className={`rounded-[24px] border ${session.borderColor} ${session.bgColor} p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-shadow hover:shadow-sm`}
          >
            <div className="flex items-center gap-4 sm:gap-6 flex-1 min-w-0">
              
              <div className="w-24 sm:w-28 flex-shrink-0">
                <p className="font-['Nunito'] text-[18px] font-[800] text-[#065567]">
                  {session.day}
                </p>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <div className={`flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(6,85,103,0.05)] ${session.iconBgColor}`}>
                  <Video size={18} className="stroke-[2.5]" />
                </div>
                
                <div className="leading-tight">
                  <p className="font-['Nunito'] text-[15px] font-[800] text-[#065567]">
                    {session.time}
                  </p>
                  <p className="font-['Nunito'] text-[11px] font-[700] text-[#4A7D88] tracking-wider uppercase">
                    {session.tz}
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-[1px] bg-[#065567]/15 mx-2" />

              <div className="truncate">
                <p className="font-['Nunito'] text-[15px] font-[800] text-[#065567]">
                  {session.type}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 justify-between sm:justify-end flex-shrink-0 border-t border-[#065567]/5 pt-3 sm:pt-0 sm:border-t-0">
              
              <div className="flex items-center gap-1.5 text-[#4A7D88]">
                <User size={16} className="text-[#4A7D88]/70" />
                <span className="font-['Nunito'] text-[14px] font-[700]">{session.teacher}</span>
              </div>

              <div className="flex items-center gap-1.5 text-[#4A7D88]">
                <Clock size={16} className="text-[#4A7D88]/70" />
                <span className="font-['Nunito'] text-[14px] font-[700]">{session.duration}</span>
              </div>
              
            </div>

          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};

export default SessionsSection;
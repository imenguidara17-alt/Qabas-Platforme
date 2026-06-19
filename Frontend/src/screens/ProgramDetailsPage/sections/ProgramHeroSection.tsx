"use client";

import { BookOpen, Clock, Video, User, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const heroItems = [
  {
    icon: User,
    label: "Age Range",
    value: "3 - 5 Years",
    bg: "bg-[#D7F1F2]",
    iconColor: "text-[#1F8A92]",
  },
  {
    icon: BookOpen,
    label: "Curriculum",
    value: "4 Modules",
    bg: "bg-[#FDE4DD]",
    iconColor: "text-[#E98674]",
  },
  {
    icon: Clock,
    label: "Duration",
    value: "3 Months",
    bg: "bg-[#D8EEF5]",
    iconColor: "text-[#2B7E9A]",
  },
  {
    icon: Video,
    label: "Live Sessions",
    value: "2 / Week",
    bg: "bg-[#FEF2C8]",
    iconColor: "text-[#B6890F]",
  },
];

export const ProgramHeroSection = (): JSX.Element => {
  return (
    <section className="bg-[#DFF5F6] pt-28 pb-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-6">

        {/* Back to Programs */}
        <div className="mb-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 rounded-full border border-[#10878B]/30 bg-[#E5F3F5] px-5 py-2.5 font-['Nunito'] font-bold text-[15px] text-[#065567] transition-all hover:bg-[#10878B] hover:text-white hover:border-[#10878B]"
          >
            <ArrowLeft size={16} /> Back to Programs
          </Link>
        </div>
        <div className="rounded-[34px] bg-white px-5 py-8 shadow-[0_30px_90px_rgba(15,98,108,0.16)] sm:px-8 sm:py-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {heroItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 rounded-[24px] border border-[#E5F3F5] bg-[#FFFFFF] px-4 py-5 shadow-sm sm:px-5">
                  <div className={`${item.bg} flex h-12 w-12 items-center justify-center rounded-full shadow-sm`}>
                    <Icon className={`${item.iconColor} h-6 w-6`} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#3A6B70] opacity-80">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xl font-extrabold text-[#0E4D56]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramHeroSection;

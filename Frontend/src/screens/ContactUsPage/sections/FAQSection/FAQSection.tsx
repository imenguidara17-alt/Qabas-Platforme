import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type TabType = "general" | "subscription" | "support";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: Record<TabType, FAQItem[]> = {
  general: [
    {
      question: "Is there a free trial?",
      answer: "Yes, we offer a 7-day free trial for new users. No credit card required to get started.",
    },
    {
      question: "What age groups do you serve?",
      answer: "We cater to children aged 3-12 years old with tailored curriculum for each age group.",
    },
    {
      question: "How do the interactive lessons work?",
      answer: "Lessons combine storytelling, gamified exercises, and interactive quizzes to keep children engaged.",
    },
  ],
  subscription: [
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time without any penalties or hidden charges.",
    },
    {
      question: "Do you offer monthly or yearly plans?",
      answer: "We offer both monthly and yearly subscription plans with flexible payment options.",
    },
  ],
  support: [
    {
      question: "What payment methods do you accept?",
      answer: "We accept credit cards, debit cards, PayPal, and other major payment methods.",
    },
    {
      question: "How can I contact customer support?",
      answer: "You can reach our support team 24/7 via email, phone, or the live chat on our website.",
    },
  ],
};

export const FAQSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-[100px] px-4 sm:px-6 lg:px-[164px]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        
        {/* --- COLONNE GAUCHE --- */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="space-y-4 sm:space-y-6">
            <div className="relative inline-flex flex-col items-start pt-4">
              <div className="absolute top-0 left-[-8px] flex h-[18px] w-5 items-start pointer-events-none">
                <span className="absolute left-[-1px] top-[7px] h-[12px] w-[2px] rotate-[-73deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[2px] top-[3px] h-[12px] w-[2px] rotate-[-43deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[8px] top-[0px] h-[12px] w-[2px] rotate-[4deg] rounded-full bg-[#f26649]" />
              </div>
              <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-widest uppercase text-xs sm:text-sm">
                FAQ
              </p>  
            </div>

            <h2 className="font-heading-heading-2 text-[28px] sm:text-[36px] lg:text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-tight">
              Got Questions? <br /> We have Got Answers
            </h2>
            
            <p className="font-body-body text-base sm:text-lg text-[#9D9D9D] max-w-md">
              Everything you need to know about the platform and how we help your child grow.
            </p>
          </div>

          {/* DÃ©coration SVG - CachÃ©e sur trÃ¨s petits mobiles pour Ã©purer, visible Ã  partir de sm */}
        </div>

        {/* --- COLONNE DROITE --- */}
        <div className="space-y-6 sm:space-y-8">
          
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {(["general", "subscription", "support"] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setOpenIndex(null);
                  }}
                  className={`
                    rounded-full px-5 sm:px-6 py-2 sm:py-2.5 font-bold transition-all duration-300 border-2 outline-none text-[13px] sm:text-[14px]
                    ${
                      isActive
                        ? "bg-[#10878B] border-[#10878B] text-white shadow-lg scale-105" 
                        : "bg-transparent border-[#065567]/20 text-[#065567] hover:bg-[#CFE7E8] hover:border-[#CFE7E8] focus:ring-4 focus:ring-[#CFE7E8]/50"
                    }
                  `}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              );
            })}
          </div>

          {/* FAQ Items List */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {faqItems[activeTab].map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`rounded-[20px] sm:rounded-[24px] transition-all duration-300 border-2 ${
                    isOpen ? "bg-white border-white shadow-sm" : "border-transparent"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-5 sm:p-6 text-left gap-4"
                  >
                    <span className="font-heading-heading-5 text-[16px] sm:text-[18px] font-bold text-[#065567] leading-snug">
                      {item.question}
                    </span>
                    <div className={`p-1 rounded-full transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 bg-[#10878B] text-[#FFFFFF]" : "text-[#065567]"
                    }`}>
                      <ChevronDownIcon size={18} className="sm:w-[20px] sm:h-[20px]" />
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 font-body-body text-sm sm:text-base text-[#065567] leading-relaxed border-t border-gray-50 pt-3 sm:pt-4">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
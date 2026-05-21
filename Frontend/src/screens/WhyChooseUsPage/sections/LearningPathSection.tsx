import React from 'react';
import { Sparkles } from 'lucide-react';

interface PathStepProps {
  badgeText: string;
  title: string;
  description: string;
  isFirst?: boolean;
  isLast?: boolean;
}

const PathStep: React.FC<PathStepProps> = ({ badgeText, title, description, isFirst, isLast }) => (
  <div className={`relative flex gap-6 ${!isFirst ? 'mt-10' : ''}`}>
    {/* Timeline Vertical Line & Dot */}
    <div className="flex flex-col items-center">
      <div className="w-4 h-4 mt-1.5 bg-white border-2 border-primry-ocean rounded-full z-10 shadow-[0_0_0_4px_rgba(207,231,232,0.4)]" />
      {!isLast && (
        <div className="absolute top-6 left-2 h-full -ml-px w-px border-l-2 border-dashed border-sky-teal -z-0" />
      )}
    </div>

    {/* Content Card */}
    <div className="space-y-3 pb-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-teal text-primry-ocean font-bold">
        <Sparkles size={14} className="fill-current" />
        <span className="text-[12px] uppercase tracking-wider">{badgeText}</span>
      </div>
      
      <h4 className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-tealed leading-tight">
        {title}
      </h4>
      
      <p className="max-w-[480px] font-body-body text-[length:var(--body-body-font-18)] font-[number:var(--body-body-font-weight)]  text-tealed leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);


export const LearningPathSection = (): JSX.Element => {
  const steps = [
    {
      badge: "For Kids Aged 3-5",
      title: "Discover & Play ",
      description: "Focus on Arabic letters and short Quranic verses through colorful stories, catchy songs, and sensory play."
    },
    {
      badge: "For Kids Aged 6-8",
      title: "Build & Understand",
      description: "Introduction to basic Tajweed and vocabulary building using gamified quests and interactive puzzles."
    },
    {
      badge: "For Kids Aged 9-12 ",
      title: "Master & Reflect",
      description: "Fluent reading and deep comprehension through personalized journeys and real-world connections."
    }
  ];

  return (
    <section className="py-12 lg:py-[50px] px-6 lg:px-[164px] bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Header & Image */}
        <div className="flex flex-col gap-12">
          <div className="space-y-6">
            <div className="relative inline-block pt-6"> 
                {/* Sparks : Positionnés de manière absolue par rapport au titre */}
                <span className="absolute -top-0 -left-6 flex h-[18px] w-5 rotate-[-0.43deg] items-start">
                    <span className="ml-[5.0px] mt-[9.2px] h-[12.01px] w-[2.07px] rotate-[-73.63deg] rounded-[20px] bg-[#f26649]" />
                    <span className="ml-[2.1px] mt-[3.6px] h-[12.02px] w-[2.07px] rotate-[-42.92deg] rounded-[20px] bg-[#f26649]" />
                    <span className="ml-[5.9px] mt-[0.1px] h-[12.02px] w-[2.07px] rotate-[3.83deg] rounded-[20px] bg-[#f26649]" />
                </span>
                {/* Little Title */}
                <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
                    Learning Path
                </p>
            </div>
            <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)]">
            A Clear Path For Every <br />Stage of Learning
            </h2>
            <p className="font-body-body text-lg text-tealed w-md">
                We guide your child through a structured and age-based journey <br /> that builds skills step by step making learning simple, engaging, <br /> and meaningful.  </p>
          </div>

          {/* Styled Image Container from Screenshot */}
          <div className="relative w-full max-w-[450px]">
            <div className="aspect-[4/3] rounded-t-full rounded-bl-full overflow-hidden border-8 border-white shadow-xl shadow-sky-teal/20">
              <img 
                src="/assets/learning-child.png" // Assurez-vous d'ajouter l'image dans votre dossier assets
                alt="Enfant apprenant"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element (optional) */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-200/30 rounded-full -z-10 blur-2xl" />
          </div>
        </div>

        {/* Right Side: Timeline Steps */}
        <div className="lg:pl-8">
          {steps.map((step, index) => (
            <PathStep
              key={index}
              badgeText={step.badge}
              title={step.title}
              description={step.description}
              isFirst={index === 0}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default LearningPathSection;
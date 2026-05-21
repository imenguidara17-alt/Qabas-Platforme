import React from 'react';
import { Lightbulb, Layout, Target, Zap, Heart, Trophy } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
  iconBg: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, bgColor, iconBg }) => (
  <div className={`p-8 rounded-[32px] ${bgColor} flex flex-col gap-4 h-full transition-transform hover:scale-[1.03] duration-300`}>
    <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center text-white shadow-sm`}>
      {icon}
    </div>
    <h3 className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#065567]">
      {title}
    </h3>
    <p className="font-body-body text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] text-d-9d-9d-9 leading-relaxed">
      {description}
    </p>
  </div>
);

export const FeaturesSection = (): JSX.Element => {
  const features = [
    {
      icon: <Lightbulb size={28} />,
      title: "Interactive Quizzes",
      description: "Quick, fun assessments that feel more like games than tests, ensuring kids retain what they learn.",
      bgColor: "bg-[#FDF8F4]", 
      iconBg: "bg-[#F26649]"
    },
    {
      icon: <Layout size={28} />,
      title: "Live Sessions",
      description: "Optional small-group classes with inspiring, verified teachers who bring energy and warmth.",
      bgColor: "bg-[#F4F9F9]", 
      iconBg: "bg-[#10878B]"
    },
    {
      icon: <Target size={28} />,
      title: "Personalized Paths",
      description: "An adaptive curriculum that changes based on your child's pace and learning style.",
      bgColor: "bg-[#FDFBF2]", 
      iconBg: "bg-[#EFC358]"
    },
    {
      icon: <Zap size={28} />,
      title: "Gamified Rewards",
      description: "Kids earn stars, unlock digital badges, and progress through levels to stay motivated.",
      bgColor: "bg-[#F6F5FF]", 
      iconBg: "bg-[#6366F1]"
    },
    {
      icon: <Heart size={28} />,
      title: "Audio Pronunciation",
      description: "Built-in voice tools that listen to your child and gently correct their Tajweed and Arabic.",
      bgColor: "bg-[#F4FDF6]", 
      iconBg: "bg-[#22C55E]"
    },
    {
      icon: <Trophy size={28} />,
      title: "Track Progress",
      description: "Track your child’s development with simple insights and visible learning milestones.",
      bgColor: "bg-[#FFF5F5]", 
      iconBg: "bg-[#EC4899]"
    }
  ];

  return (
    // bg-sandcream est la couleur de fond de la section
    <section className="py-12 lg:py-[80px] px-6 lg:px-[164px] bg-sandcream">
      <div className="max-w-7xl mx-auto">
        
        {/* Header avec Sparks */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="relative inline-flex flex-col items-start pt-4 mb-4"> 
            <div className="absolute top-0 left-[-8px] flex h-[18px] w-5 items-start pointer-events-none">
              <span className="absolute left-[-3px] top-[7px] h-[12px] w-[2px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[2px] top-[3px] h-[12px] w-[2px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[9px] top-[0px] h-[12px] w-[2px] rotate-[7deg] rounded-full bg-[#f26649]" />
            </div>
             <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
                    Our Features
             </p>
          </div>

          <h2 className="max-w-2xl font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-tight">
            Everything Your Child <br/> Needs to Succeed
          </h2>
        </div>

        {/* Grille : 3 colonnes sur écran large (lg:grid-cols-3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              {...feature}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
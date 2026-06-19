"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "../../../components/ui/button"; // Ajuste le chemin selon ton architecture
import { Badge } from "../../../components/ui/badge";   // Ajuste le chemin selon ton architecture

interface PricingPlan {
  id: string;
  price: string;
  title: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    price: "9$",
    title: "Basic",
    description: "Perfect for getting started",
    features: [
      "Access to learning materials",
      "Interactive quizzes",
      "Basic progress tracking"
    ],
    buttonText: "Get Started",
    isPopular: false,
  },
  {
    id: "standard",
    price: "19$",
    title: "Standard",
    description: "Best for regular learning",
    features: [
      "Everything in Basic",
      "Live sessions",
      "Audio pronunciation",
      "Gamified rewards"
    ],
    buttonText: "Get Standard",
    isPopular: true,
  },
  {
    id: "premium",
    price: "40$",
    title: "Premium",
    description: "Full learning experience",
    features: [
      "Everything in Standard",
      "Personalized learning",
      "Priority support",
      "Advanced tracking"
    ],
    buttonText: "Go Premium",
    isPopular: false,
  },
];

// Animation Container pour faire apparaître les cartes les unes après les autres
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  },
};

export const PriceSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white font-['Nunito'] py-20 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* --- ÉTINCELLES & TITRE CENTRÉS --- */}
        <div className="relative mb-3 pt-6 inline-block mx-auto text-center">
          <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
            <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
          </div>
          <span className="font-['Nunito'] text-[22px] font-[800] text-[#f26649] tracking-[0.2em] ">
            Pricing
          </span>
        </div>

        {/* --- SOUS-TITRE --- */}
        <h2 className="text-[#065567] text-[32px] sm:text-[40px] font-[900] text-center mb-16 tracking-tight">
          Find the Perfect Plan
        </h2>

        {/* --- GRILLE DES CARTES DE PRIX ANIMÉE --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch"
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative group h-full flex flex-col"
            >
              {/* Effet d'ombre/carte empilée 3D visible en bas à l'arrière plan */}
              <div 
                className={`absolute inset-0 rounded-[28px] translate-y-3 transition-transform ${
                  plan.isPopular ? "bg-[#0d6e75]" : "bg-[#10878B]/20"
                }`}
              />

              {/* Conteneur principal de la carte */}
              <div 
                className={`relative flex-1 flex flex-col rounded-[28px] p-8 border-2 transition-all h-full ${
                  plan.isPopular 
                    ? "bg-[#10878B] border-[#10878B] text-white" 
                    : "bg-white border-[#E5F3F5] text-[#065567]"
                }`}
              >
                {/* Badge "Most Popular" pour la carte centrale */}
                {plan.isPopular && (
                  <div className="absolute top-6 right-6">
                    <Badge 
                      variant="outline" 
                      className="bg-white/20 border-transparent text-white font-[700] px-3 py-1 rounded-full text-[11px]"
                    >
                      Most Popular
                    </Badge>
                  </div>
                )}

                {/* Prix, Titre & Description */}
                <div className="mb-8">
                  <div className="text-[48px] font-[900] tracking-tight leading-none mb-4">
                    {plan.price}
                  </div>
                  <h3 className="text-[24px] font-[900] mb-1">
                    {plan.title}
                  </h3>
                  <p className={`text-[14px] font-[600] ${plan.isPopular ? "text-white/80" : "text-[#4A7D88]"}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Liste des fonctionnalités (Features) */}
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[14px] font-[600] leading-tight">
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.isPopular ? "bg-white/20 text-white" : "bg-[#E5F3F5] text-[#10878B]"
                      }`}>
                        <Check size={12} className="stroke-[3]" />
                      </span>
                      <span className={plan.isPopular ? "text-white" : "text-[#065567]"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Bouton d'Action */}
                <Button
                  className={`w-full h-12 rounded-full font-[800] text-[15px] border-none shadow-none transition-transform active:scale-98 ${
                    plan.isPopular
                      ? "bg-white text-[#10878B] hover:bg-white/95"
                      : "bg-[#10878B] text-white hover:bg-[#0d6e75]"
                  }`}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default PriceSection;
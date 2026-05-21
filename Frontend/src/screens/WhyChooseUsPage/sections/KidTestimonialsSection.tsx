"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  age: string;
  text: string;
  image: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sami",
    age: "8 ans",
    text: "J'adore apprendre l'arabe avec les jeux ! C'est comme une aventure tous les jours.",
    image: "/assets/kid1.png",
    color: "bg-[#FDF8F4]",
  },
  {
    id: 2,
    name: "Lina",
    age: "6 ans",
    text: "Les histoires sont magnifiques. Je peux maintenant lire mes premiers mots toute seule !",
    image: "/assets/kid2.png",
    color: "bg-[#F4F9F9]",
  },
  {
    id: 3,
    name: "Youssef",
    age: "10 ans",
    text: "Le parcours est super clair. Je gagne des badges en apprenant le Coran, c'est motivant.",
    image: "/assets/kid3.png",
    color: "bg-[#FDFBF2]",
  },
  {
    id: 4,
    name: "Maya",
    age: "7 ans",
    text: "C'est mon application préférée. J'aime beaucoup les couleurs et les petits personnages.",
    image: "/assets/kid4.png",
    color: "bg-[#F6F5FF]",
  }
];

export const KidTestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(1);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 lg:py-[100px] bg-sandcream overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header avec Sparks */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="relative inline-flex flex-col items-start pt-4 mb-4"> 
            <div className="absolute top-0 left-[-8px] flex h-[18px] w-5 items-start pointer-events-none">
              <span className="absolute left-[5px] top-[9px] h-[12px] w-[2px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[2px] top-[3px] h-[12px] w-[2px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[8px] top-[0px] h-[12px] w-[2px] rotate-[4deg] rounded-full bg-[#f26649]" />
            </div>
            <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] uppercase tracking-widest">
              Témoignages
            </p>
          </div>

          <h2 className="max-w-2xl font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-tight">
            Ce que nos petits explorateurs <br /> disent de nous
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative flex flex-col items-center">
          {/* Augmentation de la hauteur à 500px pour laisser respirer les cartes agrandies */}
          <div className="flex items-center justify-center w-full h-[500px] relative">
            {testimonials.map((item, index) => {
              const position = (index - currentIndex + testimonials.length) % testimonials.length;
              
              let xOffset = 0;
              let scale = 0.8;
              let zIndex = 0;
              let opacity = 0;

              if (position === 0) { // Centre
                xOffset = 0;
                scale = 1.1;
                zIndex = 20;
                opacity = 1;
              } else if (position === 1) { // Droite
                xOffset = 500; // Augmenté de 320 à 500 pour plus d'espace
                scale = 0.85;
                zIndex = 10;
                opacity = 0.5; // Légèrement réduit pour détacher le centre
              } else if (position === testimonials.length - 1) { // Gauche
                xOffset = -500; // Augmenté de -320 à -500
                scale = 0.85;
                zIndex = 10;
                opacity = 0.5;
              }

              return (
                <motion.div
                  key={item.id}
                  animate={{
                    x: xOffset,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, // Un peu plus doux pour l'espacement large
                    damping: 25,
                    opacity: { duration: 0.3 }
                  }}
                  style={{ zIndex }}
                  className={`absolute w-[380px] p-10 rounded-[40px] ${item.color} shadow-xl border-4 border-white flex flex-col items-center text-center gap-6`}
                >
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-[#F26649] p-2 rounded-full text-white">
                      <Quote size={16} fill="white" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading-heading-3 text-[24px] text-[#065567] font-bold">
                      {item.name}, <span className="text-[#10878B]">{item.age}</span>
                    </h4>
                    <p className="font-body-body text-d-9d-9d-9 italic text-lg leading-relaxed">
                      "{item.text}"
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-8 mt-4">
            <button 
              onClick={handlePrev}
              className="p-4 rounded-full bg-white text-[#065567] shadow-lg hover:bg-[#F26649] hover:text-white transition-all active:scale-95"
            >
              <ChevronLeft size={28} />
            </button>
            <button 
              onClick={handleNext}
              className="p-4 rounded-full bg-white text-[#065567] shadow-lg hover:bg-[#F26649] hover:text-white transition-all active:scale-95"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KidTestimonialsSection;

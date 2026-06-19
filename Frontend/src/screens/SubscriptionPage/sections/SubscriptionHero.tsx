"use client";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/button"; // Ajuste le chemin selon ton architecture

export const SubscriptionHero = (): JSX.Element => {
  return (
    <div className="w-full bg-[#CFE7E8] font-['Nunito'] overflow-hidden">
      
      {/* --- SECTION HERO DE L'ABONNEMENT --- */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 pt-20 pb-24 flex flex-col items-center text-center">
        
        {/* --- SPARK & TITLE --- */}
        <div className="relative mb-3 pt-6 select-none">
          <div className="absolute top-4 left-[-16px] flex h-5 w-6 pointer-events-none">
            <span className="absolute left-[0px] top-[8px] h-[10px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#E9C46A]" />
            <span className="absolute left-[4px] top-[3px] h-[10px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#E9C46A]" />
            <span className="absolute left-[10px] top-[0px] h-[10px] w-[2.5px] rotate-[5deg] rounded-full bg-[#E9C46A]" />
          </div>
          
          <h1 className="font-['Nunito'] text-[44px] md:text-[56px] font-[900] text-[#065567] tracking-tight leading-none">
            Subscription             
        </h1>
        </div>

        {/* --- SUBTITLE --- */}
        <p className="font-['Nunito'] text-[24px] md:text-[32px] font-[800] text-[#065567] mt-2 mb-10 max-w-2xl leading-snug">
          Choose the Best Learning <br /> Journey for Your Child
        </p>

        {/* --- BOUTON D'ACTION SANS HOVER --- */}
        <Button 
          style={{ backgroundColor: "#EFC358" }}
          className="text-white font-[800] text-[18px] h-14 px-10 rounded-full shadow-none border-none transition-transform active:scale-95 flex items-center gap-2"
        >
          Choose Your Plan <ArrowRight size={20} className="stroke-[2.5]" />
        </Button>

      </section>
    </div>
  );
};
export default SubscriptionHero;
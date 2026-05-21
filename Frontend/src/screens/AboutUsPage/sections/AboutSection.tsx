import { Badge } from "../../../components/ui/badge";

export const AboutSection = (): JSX.Element => {
  return (
    <section 
      className="relative w-full bg-white flex items-center justify-center py-16 lg:py-0" 
      style={{ minHeight: '628px' }} // Hauteur fixe selon Figma
    >
      <div className="mx-auto w-full max-w-[1437px] px-6 lg:px-[100px] flex flex-col lg:flex-row items-center justify-center gap-[121px]">
        
        {/* --- CONTENU TEXTE (GAUCHE) --- */}
        <div className="flex flex-col items-start max-w-[580px] z-10">
          
          {/* Label "About" avec Sparks (Éclats) */}
          <div className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              About
            </span>
          </div>

          {/* Titre Principal avec soulignement courbé jaune (#EFC358) */}
          <h2 className="relative font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] text-[#065567] leading-[1.1]">
            A Modern Way to <br /> 
            <span className="relative inline-block">
              Learn Arabic & Quran
              <svg className="absolute -bottom-3 left-0 w-full h-3" viewBox="0 0 400 12" fill="none" preserveAspectRatio="none">
                <path d="M2 10C60 3 150 3 240 5C310 7 370 10 398 10" stroke="#EFC358" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>

          <div style={{ height: '53px' }} aria-hidden="true" />

          <p className="font-body-body text-[18px] leading-[1.8] text-tealed mb-10 [font-family:'Noto Sans Arabic',sans-serif]">
            Qabas is an interactive e-learning platform designed for children aged 3 to 12 
            living abroad. We help them learn Arabic and Quran in a fun, structured, and 
            meaningful way so they stay connected to their roots.
          </p>

          <Badge className="flex items-center gap-2 bg-[#CFE7E8] hover:bg-[#CFE7E8] border-none rounded-full px-5 py-3 shadow-none">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#10878B]">
              <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill="currentColor"/>
            </svg>
            <span className="text-[#10878B] font-extrabold text-[15px] [font-family:'Nunito',sans-serif]">
                For Kids Aged 3 - 12
            </span>
          </Badge>
        </div>

        {/* --- SECTION IMAGE (DROITE) --- */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-center min-h-[550px]">
          {/* Le Blob (Effet de fond non coupé) */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-[115%] h-[115%] bg-[#FFF9E5] rounded-full blur-[100px] opacity-70 scale-110" />
            <img 
              src="/images/yellow-blob.png" 
              alt=""
              className="w-full h-auto object-contain pointer-events-none drop-shadow-xl"
            />
          </div>

          {/* L'image de la petite fille (Statique) */}
          <div className="relative z-10 w-full max-w-[550px]">
            <img 
              src="/images/about-girl.svg" 
              alt="Kid learning Arabic with Qabas"
              className="w-full h-auto object-contain pointer-events-none drop-shadow-xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
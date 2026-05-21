import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

const newsletterContent = {
  title: "Join Our Newsletter For Weekly \n sparks of wisdom",
  description:
    "Get parenting tips, free ressources, and early acess to new lessons delivered to your inbox",
  emailPlaceholder: "Your email adress",
  cta: "Subscribe",
};

export const NewsletterSection = (): JSX.Element => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation simple pour déclencher l'animation
    if (!email || !email.includes("@")) {
      setError(true);
      // On réinitialise l'état d'erreur après l'animation pour pouvoir re-vibrer au prochain clic
      setTimeout(() => setError(false), 500);
    } else {
      console.log("Email collecté :", email);
      setError(false);
      // Logique d'envoi ici
    }
  };

  return (
    <section className="w-full px-[38px] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto">
        <Card className="w-full overflow-hidden rounded-[48px] border-0 bg-[#F7E1AD] shadow-none">
          <CardContent className="p-0 relative min-h-[500px] flex items-center justify-center">
            
            {/* --- MOTIFS DÉCORATIFS (Design Qabas) --- */}
            <img
              className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-auto opacity-70"
              alt=""
              src="/images/Motif-Orange-Gauche.svg" 
            />
            <img
              className="pointer-events-none absolute top-0 right-0 h-[300px] w-auto opacity-70"
              alt=""
              src="/images/Motif-Orange-Droite.svg"
            />

            {/* --- CONTENU CENTRAL --- */}
            <div className="relative z-10 px-6 py-20 flex flex-col items-center text-center max-w-4xl">
              
              <header className="relative z-10 mx-auto flex w-full flex-col items-center">
                {/* Titre avec respect des sauts de ligne */}
                <h2 className="whitespace-pre-line font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[1.2] tracking-[var(--heading-heading-1-letter-spacing)] text-[#065567]">
                  {newsletterContent.title}
                </h2>
                
                <p className="mt-8 max-w-[631px] font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-relaxed text-[#065567]/70">
                  {newsletterContent.description}
                </p>
              </header>

              <form 
                onSubmit={handleSubscribe}
                className="relative z-10 mt-12 flex w-full max-w-[622px] flex-col items-center gap-3 sm:flex-row sm:items-stretch sm:justify-center"
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  {newsletterContent.emailPlaceholder}
                </label>
                
                <Input
                  id="newsletter-email"
                  type="email"
                  placeholder={newsletterContent.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if(error) setError(false);
                  }}
                  error={error} // Déclenche le "shake" de input.tsx
                  className={cn(
                    // Style spécifique Newsletter : Hauteur, Arrondi, Couleurs
                    "h-16 w-full sm:w-[442px] rounded-full px-8 bg-[#f9e7bc] border-[#4a6e7533] text-[#065567] placeholder:text-[#065567]/40",
                    // On force le maintien du fond crème même au focus pour ne pas avoir de flash blanc
                    "focus:bg-[#f9e7bc]"
                  )}
                />

                <Button
                  type="submit"
                  className="h-16 rounded-full bg-[#065567] px-10 font-heading-heading-4 text-[19px] font-black text-white hover:bg-[#065567]/90 transition-transform active:scale-95 shadow-md"
                >
                  {newsletterContent.cta}
                </Button>
              </form>

            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
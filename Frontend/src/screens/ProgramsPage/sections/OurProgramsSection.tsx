import { Badge } from "../../../components/ui/badge";
import { Card, CardContent } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { ArrowRight, CheckCircle2, Clock, BookOpen } from "lucide-react";

export const OurProgramsSection = (): JSX.Element => {
  const programs = [
    {
      title: "Arabic Alphabet Adventure",
      age: "Ages 3 - 5",
      price: "49",
      rating: "4.8",
      description: "A playful introduction to Arabic letters through storytelling and interactive games.",
      lessons: "24 Lessons",
      duration: "12 Weeks",
      benefits: ["Letter Recognition", "Correct Pronunciation", "Basic Vocabulary"],
      image: "/images/Vector 9.png", 
    }
  ];

  return (
    // bg-sand-cream supprimé, remplacé par bg-white ou simplement retiré
    <section className="bg-white py-20 lg:px-[84px]">
      <div className="mx-auto max-w-[1440px] px-6">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col items-start">
          <div className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-20px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
            </div>
            <span className="font-nunito text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-secondary-coral tracking-[0.22em] uppercase">
              Our Programs
            </span>
          </div>
          <h2 className="font-nunito text-tealed max-w-2xl text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-tight">
            Tailored Learning for Every Stage
          </h2>
        </div>

        {/* Grid avec cartes augmentées */}
        <div className="grid grid-cols-1 gap-[40px] md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program, index) => (
            <article key={index} className="relative group">
              
              {/* Badge Age */}
              <Badge className="absolute left-0 top-1 z-30 inline-flex h-8 rounded-full bg-sky-teal px-4 py-0 border-none shadow-sm">
                <div className="flex items-center gap-2">
                  <img className="h-3.5 w-3.5" alt="Smile" src="/smile.svg" />
                  <span className="font-nunito text-[12px] font-bold text-primry-ocean">
                    {program.age}
                  </span>
                </div>
              </Badge>

              <Card className="relative overflow-hidden rounded-[24px] border-0 bg-transparent shadow-none">
                <CardContent className="relative p-0 min-h-[600px]">
                  
                  {/* VECTOR 8: Background adaptatif */}
                  <img
                    className="absolute left-0 top-0 h-full w-full object-stretch z-0"
                    alt="Card Shape"
                    src="/images/Vector 8.svg"
                  />

                  {/* Zone Image / Vector 9 */}
                  <div className="relative z-10 h-[280px] w-full overflow-hidden rounded-t-[24px]">
                    <img 
                      src={program.image} 
                      className="h-full w-full object-cover" 
                      alt={program.title} 
                    />
                    
                    <div className="absolute right-6 top-8 flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow-md">
                      <img src="/star-2.svg" className="h-4 w-4" alt="star" />
                      <span className="font-nunito text-sm font-bold text-tealed">{program.rating}</span>
                    </div>
                  </div>

                  {/* Contenu principal */}
                  <div className="relative z-10 px-8 pb-10 pt-8 flex flex-col min-h-[320px]">
                    <h3 className="font-nunito text-tealed mb-4 text-[26px] font-black leading-tight">
                      {program.title}
                    </h3>

                    <p className="font-noto-arabic text-slategray mb-6 line-clamp-3 text-[16px] leading-relaxed">
                      {program.description}
                    </p>

                    {/* Stats Icons */}
                    <div className="mb-6 flex items-center gap-8">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-tealed/40" />
                        <span className="font-nunito text-[14px] font-bold text-slategray">{program.lessons}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-tealed/40" />
                        <span className="font-nunito text-[14px] font-bold text-slategray">{program.duration}</span>
                      </div>
                    </div>

                    {/* Benefits Section */}
                    <div className="mb-8 space-y-3 flex-1">
                      {program.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-secondary-green shrink-0" />
                          <span className="font-noto-arabic text-[15px] font-medium text-tealed">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Footer : Prix et Bouton Enroll Now sans fond */}
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-100">
                      <div className="flex flex-col">
                        <span className="font-nunito text-2xl font-black text-secondary-coral">
                          ${program.price}
                        </span>
                      </div>

                      <Button 
                        variant="ghost" 
                        className="group flex items-center gap-3 p-0 bg-transparent text-tealed hover:bg-transparent hover:text-secondary-coral"
                      >
                        <span className="font-nunito text-[16px] font-black uppercase tracking-wider">
                          Enroll Now
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-tealed/10 transition-all group-hover:bg-secondary-coral group-hover:text-white">
                           <ArrowRight className="h-5 w-5" />
                        </div>
                      </Button>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProgramsSection;
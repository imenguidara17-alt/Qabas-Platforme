import { Card, CardContent } from "../../../components/ui/card";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Our Mission: Nurturing Young Hearts & Minds",
    description:
      "We strive to provide accessible, high-quality Islamic education that speaks the language of children play, curiosity, and love fostering a lifelong bond with the Quran and Arabic language.",
    variant: "bg-[#CFE7E8]", // Sky Teal
    textColor: "text-[#065567]", // Ocean Teal sombre
    iconPath: "/images/Mission.png",
    alt: "Mission Icon",
  },
  {
    title: "Our Vision: Raising a Connected Generation",
    description:
      "We envision a world where every Muslim child feels proud of their heritage, confident in their Arabic, and deeply connected to their faith, feeling at home with the Quran no matter where they live.",
    variant: "bg-[#10878B]", // Primary Ocean
    textColor: "text-white",
    iconPath: "/images/vision.png",
    alt: "Vision Icon",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 }, // Réduction de la distance de glisse
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const MissionVision = (): JSX.Element => {
  return (
    // Réduction du py-20 à py-12 pour minimiser la hauteur globale
    <section className="bg-white py-12 overflow-hidden">
      <div className="mx-auto max-w-[1437px] px-5 sm:px-8 md:px-12 lg:px-[100px]">
        
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center" // Réduction du margin bottom (mb-16 -> mb-10)
        >
          <h2 className="font-heading-heading-1 text-[22px] sm:text-[28px] md:text-[36px] lg:text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] text-[#065567]">
            Mission & Vision
          </h2>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {cards.map((card) => (
            <motion.div key={card.title} variants={cardVariants}>
              <Card
                className={`h-full overflow-hidden rounded-[32px] border-0 shadow-sm ${card.variant}`} // Arrondi légèrement réduit pour la compacité
              >
                {/* Réduction du padding interne (px-10 py-12 -> px-8 py-8) */}
                <CardContent className="p-3 sm:p-5 md:p-6 lg:px-8 lg:py-8">
                  <div className="mb-3 sm:mb-4 md:mb-5 flex h-9 w-9 sm:h-11 sm:w-11 md:h-[60px] md:w-[60px] items-center justify-center rounded-full bg-white shadow-sm">
                    <img
                      src={card.iconPath}
                      alt={card.alt}
                      className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 object-contain"
                    />
                  </div>

                  <h3 className={`font-heading-heading-3 text-[13px] sm:text-[16px] md:text-[20px] lg:text-[24px] font-bold leading-snug mb-2 sm:mb-3 md:mb-4 ${card.textColor}`}>
                    {card.title}
                  </h3>

                  <p className={`font-body-body text-[11px] sm:text-[13px] md:text-[15px] lg:text-[16px] leading-[1.6] ${card.textColor === "text-white" ? "text-white/90" : "text-[#4A7D88]"} [font-family:'Noto Sans Arabic',sans-serif]`}>
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;
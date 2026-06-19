import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const journeyItems = [
  {
    title: "Discover",
    description:
      "Kids explore Arabic letters and sounds in a fun and engaging way.",
    iconSrc: "images/rechercher-2.png",
    iconAlt: "Rechercher",
    iconBg: "bg-[#DBF2EA]",
    order: "icon-top",
  },
  {
    title: "Learn",
    description: "Develop reading skills with simple, structured lessons.",
    iconSrc: "images/demence-1.png",
    iconAlt: "Demence",
    iconBg: "bg-sky-teal",
    order: "icon-bottom",
  },
  {
    title: "Practice",
    description: "Interactive activities and quizzes reinforce learning.",
    iconSrc: "images/manette-de-jeu-1.png",
    iconAlt: "Manette de jeu",
    iconBg: "bg-[#f9d6cd]",
    order: "icon-top",
  },
  {
    title: "Grow",
    description: "Build confidence and connect with language and identity.",
    iconSrc: "images/plant-1.png",
    iconAlt: "Star",
    iconBg: "bg-sand-cream",
    order: "icon-bottom",
  },
] as const;

const connectorLines = [
  {
    src: "images/line-4.svg",
    alt: "Decorative connector line",
    className: "hidden xl:block absolute left-[16.7%] top-[108px] w-[170px]",
  },
  {
    src: "images/line-3.svg",
    alt: "Decorative connector line",
    className: "hidden xl:block absolute left-[41.2%] top-[108px] w-[170px]",
  },
  {
    src: "images/line-4.svg",
    alt: "Decorative connector line",
    className: "hidden xl:block absolute left-[66%] top-[114px] w-[170px]",
  },
] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 18, delay: i * 0.13 },
  }),
};

export const LearningJourneySection = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <section className="relative mt-20 w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pb-14 pt-10 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-2 flex items-end gap-2">
            <div className="relative h-11 w-2 shrink-0 mb-0.5">
              <span className="absolute left-[0px]  top-[10px] h-[13px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[7px]  top-[3px]  h-[13px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[15px] top-[0px]  h-[13px] w-[2.5px] rotate-[4deg]   rounded-full bg-[#f26649]" />
            </div>
            <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
              Why Qabas
            </p>
          </div>
          <div className="relative max-w-[474px]">
            <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[var(--heading-heading-2-line-height)] tracking-[var(--heading-heading-2-letter-spacing)] text-tealed [font-style:var(--heading-heading-2-font-style)]">
              <span className="text-[#065567]">A </span>
              <span className="text-[#efc358]">Learning Journey</span>
              <span className="text-[#065567]"> Designed for Every Child</span>
            </h2>
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="absolute right-[-8px] top-[10px] hidden lg:flex"
            >
              <Button
                type="button"
                size="icon"
                onClick={() => navigate('/why-choose-us')}
                className="h-12 w-12 rounded-3xl bg-[#10878b] hover:bg-[#10878b]/90"
              >
                <img
                  className="h-[28.29px] w-[28.29px]"
                  alt="Component lucide"
                  src="images/component-1-lucide-arrow-right-2.svg"
                />
              </Button>
            </motion.div>
          </div>
        </motion.header>

        <div className="relative mt-16 w-full">
          {connectorLines.map((line, index) => (
            <img
              key={`connector-${index}`}
              className={line.className}
              alt={line.alt}
              src={line.src}
            />
          ))}

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {journeyItems.map((item, i) => {
              const isIconTop = item.order === "icon-top";

              return (
                <motion.div
                  key={item.title}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                >
                  <Card className="border-0 bg-transparent shadow-none">
                    <CardContent className="flex h-full flex-col items-center p-0 text-center">
                      {isIconTop ? (
                        <>
                          <div
                            className={`mb-[17px] flex h-[100px] w-[100px] items-center justify-center rounded-full ${item.iconBg}`}
                          >
                            <img
                              className="h-10 w-10 object-cover"
                              alt={item.iconAlt}
                              src={item.iconSrc}
                            />
                          </div>
                          <h3 className="min-h-[38px] font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#065567] [font-style:var(--heading-heading-4-font-style)]">
                            {item.title}
                          </h3>
                          <p className="[font-family:'Noto_Sans_Arabic',Helvetica] mt-[17px] max-w-[301px] text-center text-lg font-normal leading-[normal] tracking-[0] text-tealed">
                            {item.description}
                          </p>
                        </>
                      ) : (
                        <>
                          <h3 className="min-h-[38px] font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#065567] [font-style:var(--heading-heading-4-font-style)]">
                            {item.title}
                          </h3>
                          <p className="[font-family:'Noto_Sans_Arabic',Helvetica] mt-[17px] max-w-[301px] text-center text-lg font-normal leading-[normal] tracking-[0] text-tealed">
                            {item.description}
                          </p>
                          <div
                            className={`mt-[17px] flex h-[100px] w-[100px] items-center justify-center rounded-full ${item.iconBg}`}
                          >
                            <img
                              className="h-10 w-10 object-cover"
                              alt={item.iconAlt}
                              src={item.iconSrc}
                            />
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

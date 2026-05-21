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

export const LearningJourneySection = (): JSX.Element => {
  return (
    <section className="relative mt-20 w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pb-14 pt-10 sm:px-6 lg:px-8">
        <header className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-[18px] w-5 rotate-[-0.43deg]">
              <div className="ml-[5px] mt-[9.2px] h-[12.01px] w-[2.07px] rotate-[-73.62deg] rounded-[20px] bg-[#f26649]" />
              <div className="ml-[2.1px] mt-[3.6px] h-[12.01px] w-[2.07px] rotate-[-42.91deg] rounded-[20px] bg-[#f26649]" />
              <div className="ml-[5.9px] mt-[0.1px] h-[12.01px] w-[2.07px] rotate-[3.83deg] rounded-[20px] bg-[#f26649]" />
            </div>
            <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
              Why Qabas
            </p>
          </div>
          <div className="relative max-w-[474px]">
            <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[var(--heading-heading-2-line-height)] tracking-[var(--heading-heading-2-letter-spacing)] text-tealed [font-style:var(--heading-heading-2-font-style)]">
              <span className="text-[#0b3c49]">A </span>
              <span className="text-[#efc358]">Learning Journey</span>
              <span className="text-[#0b3c49]"> Designed for Every Child</span>
            </h2>
            <Button
              type="button"
              size="icon"
              className="absolute right-[-8px] top-[10px] hidden h-12 w-12 rounded-3xl bg-[#10878b] hover:bg-[#10878b]/90 lg:flex"
            >
              <img
                className="h-[28.29px] w-[28.29px]"
                alt="Component lucide"
                src="images/component-1-lucide-arrow-right-2.svg"
              />
            </Button>
          </div>
        </header>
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
            {journeyItems.map((item) => {
              const isIconTop = item.order === "icon-top";

              return (
                <Card
                  key={item.title}
                  className="border-0 bg-transparent shadow-none"
                >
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

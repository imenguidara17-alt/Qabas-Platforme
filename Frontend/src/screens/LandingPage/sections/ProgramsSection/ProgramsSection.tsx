import { ArrowRightIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const programs = [
  {
    age: "Ages 3 - 5",
    title: "Baraem Qabas",
    description:
      "A playful introduction to Arabic through stories ,sounds and activities.",
  },
  {
    age: "Ages 6 – 8",
    title: "Rowad Qabas",
    description:
      "Build strong reading and understanding skills with structured lessons.",
  },
  {
    age: "Ages 3 - 5",
    title: "Baraem Qabas",
    description:
      "Build strong reading and understanding skills with structured lessons.",
  },
];

export const ProgramsSection = (): JSX.Element => {
  return (
    <section className="relative mt-20 w-full overflow-hidden rounded-[40px] bg-sand-cream py-10 lg:py-12 lg:px-10">
      <img
        className="pointer-events-none absolute right-0 top-0 w-[220px] max-w-[36%] sm:w-[320px] lg:w-[450px]"
        alt="Motif"
        src="/images/motif-3.svg"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1364px] flex-col gap-8">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[440px] flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-[60px] w-7 rotate-[-0.43deg]">
                <div className="mt-[13.3px] ml-[7.2px] h-[17.31px] w-[2.98px] rotate-[-73.62deg] rounded-[20px] bg-[#f26649]" />
                <div className="mt-[5.2px] ml-[3px] h-[17.31px] w-[2.98px] rotate-[-42.91deg] rounded-[20px] bg-[#f26649]" />
                <div className="mt-[0.1px] ml-[8.5px] h-[17.31px] w-[2.98px] rotate-[3.83deg] rounded-[20px] bg-[#f26649]" />
              </div>
              <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
                Our Programs
              </p>
            </div>
            <h2 className="[font-family:'Nunito',Helvetica] text-[28px] font-normal leading-7 tracking-[0] text-transparent">
              <span className="font-heading-heading-3 text-[#065567] font-[number:var(--heading-heading-3-font-weight)] tracking-[var(--heading-heading-3-letter-spacing)] [font-style:var(--heading-heading-3-font-style)]">
                Find the{" "}
              </span>
              <span className="font-heading-heading-3 text-[#10878b] font-[number:var(--heading-heading-3-font-weight)] tracking-[var(--heading-heading-3-letter-spacing)] [font-style:var(--heading-heading-3-font-style)]">
                Perfect Program
              </span>
              <span className="font-heading-heading-3 text-[#065567] font-[number:var(--heading-heading-3-font-weight)] tracking-[var(--heading-heading-3-letter-spacing)] [font-style:var(--heading-heading-3-font-style)]">
                {" "}
                for Your Child
              </span>
            </h2>
          </div>
          <Button className="z-10 inline-flex h-[52px] w-fit shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#10878B] bg-transparent px-[30px] [font-family:'Nunito',Helvetica] text-[17px] font-extrabold text-[#10878B] hover:bg-[#10878B]/5 lg:self-end">
            Explore Programs
          </Button>
        </header>
        <div className="grid grid-cols-1 gap-[26px] md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program, index) => (
            <article key={`${program.title}-${index}`} className="relative">
              <Badge className="absolute top-1 left-0 z-20 inline-flex h-7 rounded-full bg-sky-teal px-3 py-0 hover:bg-sky-teal">
                <span className="inline-flex items-center gap-2">
                  <img className="h-3 w-2" alt="Smile" src="/smile.svg" />
                  <span className="[font-family:'Nunito',Helvetica] text-[11px] font-bold leading-[13.2px] tracking-[0] text-primry-ocean">
                    {program.age}
                  </span>
                </span>
              </Badge>
              <Card className="overflow-hidden rounded-[20px] border-0 bg-transparent shadow-none">
                <CardContent className="relative p-0">
                  <div className="relative min-h-[476px] w-full">
                    <img
                      className="absolute left-0 h-[473px] w-200"
                      alt="Vector"
                      src="/images/Vector 8.svg"
                    />
                    <img
                    className="absolute left-0 top-0 h-[233px] w-[400px] rounded-[20px] object-cover"
                    alt="Program"
                    src="/images/Vector 9.png"
                    />
                
                    <div className="absolute left-[30px] top-[254px] flex h-7 w-[210px] items-center font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-tealed [font-style:var(--heading-heading-4-font-style)]">
                      {program.title}
                    </div>
                    <p className="absolute left-[30px] top-[282px] flex h-[69px] w-[calc(100%-60px)] items-center font-body-body text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] leading-[var(--body-body-line-height)] tracking-[var(--body-body-letter-spacing)] text-d-9d-9d-9 [font-style:var(--body-body-font-style)]">
                      {program.description}
                    </p>
                    <div className="absolute left-[30px] top-[362px] flex h-[22px] w-[90px] items-center">
                      <div className="relative h-[22px] w-5">
                        <img
                          className="absolute left-[6.24%] top-[10.92%] h-[79.16%] w-[87.5%]"
                          alt="Icon"
                          src="/icon.svg"
                        />
                      </div>
                      <div className="flex h-[22px] w-[65px] items-center justify-center font-body-body text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] leading-[var(--body-body-line-height)] tracking-[var(--body-body-letter-spacing)] text-d-9d-9d-9 [font-style:var(--body-body-font-style)]">
                        5 Lessons
                      </div>
                    </div>
                    <div className="absolute left-[143px] top-[362px] flex h-[22px] w-[90px] items-center gap-[3px]">
                      <img
                        className="h-[22px] w-[22px]"
                        alt="Solid general clock"
                        src="/solid-general-clock.svg"
                      />
                      <div className="flex h-[22px] w-[63px] items-center justify-center font-body-body text-center text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] leading-[var(--body-body-line-height)] tracking-[var(--body-body-letter-spacing)] text-d-9d-9d-9 [font-style:var(--body-body-font-style)]">
                        10 Weeks
                      </div>
                    </div>
                    <div className="absolute left-[30px] top-[423px] flex h-5 w-[108px] gap-[3px]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <img
                          key={`star-${index}-${starIndex}`}
                          className={
                            starIndex === 0
                              ? "ml-[0.5px] h-[18.09px] w-[19.02px]"
                              : "h-[18.09px] w-[19.02px]"
                          }
                          alt="Star"
                          src="/star-2.svg"
                        />
                      ))}
                    </div>
                    <Button className="absolute left-[185px] top-[409px] h-11 rounded-full bg-[#10878b] px-[22px] py-0 text-white hover:bg-[#10878b]">
                      <span className="[font-family:'Nunito',Helvetica] text-[15px] font-extrabold leading-[18px] tracking-[0]">
                        Explore Program
                      </span>
                      <ArrowRightIcon className="h-[18px] w-[18px]" />
                    </Button>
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

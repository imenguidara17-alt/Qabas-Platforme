import { ArrowRightIcon, Play } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const heroDecorBars = [
  "rotate-[-73.62deg] mt-[20.8px]",
  "rotate-[-42.91deg] mt-[8.1px]",
  "rotate-[3.83deg] mt-[0.1px]",
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full px-3 pt-4 sm:px-4 lg:px-6">
      <Card className="w-full overflow-hidden rounded-[40px] border-0 bg-sky-teal shadow-none">
        <CardContent className="p-0">
          <div className="grid min-h-[682px] grid-cols-1 items-center gap-8 px-6 py-10 sm:px-8 md:px-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)] lg:px-14 lg:py-0">
            <div className="order-2 flex flex-col items-start justify-center lg:order-1 lg:max-w-[640px]">
              <div className="mb-6 flex w-full justify-start lg:mb-4">
                <div className="flex h-10 w-11 rotate-[0 deg]">
                  {heroDecorBars.map((barClassName, index) => (
                    <div
                      key={`hero-decor-bar-${index}`}
                      className={`h-[27.16px] w-[4.68px] rounded-[20px] bg-[#efc358] ${barClassName} ${index === 0
                        ? "ml-[11.3px]"
                        : index === 1
                          ? "ml-[4.7px]"
                          : "ml-[13.4px]"
                        }`}
                    />
                  ))}
                </div>
              </div>
              <header className="space-y-5">
                <h1 className="max-w-[568px] font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[1.15] tracking-[var(--heading-heading-1-letter-spacing)] text-[#065567] [font-style:var(--heading-heading-1-font-style)]">
                  Where Little Hearts
                  <br />
                  Learn the Language of
                  <br />
                  the Quran
                </h1>
                <p className="max-w-[631px] font-heading-heading-5 text-[length:var(--heading-heading-5-font-size)] font-[number:var(--heading-heading-5-font-weight)] leading-[var(--heading-heading-5-line-height)] tracking-[var(--heading-heading-5-letter-spacing)] text-d-9d-9d-9 [font-style:var(--heading-heading-5-font-style)]">
                  Qabas helps expatriate children aged 3–12 stay connected to
                  Arabic and the Quran through live, joyful, and structured
                  lessons from home
                </p>
              </header>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button
                  type="button"
                  className="h-auto rounded-full bg-[#efc358] px-[38px] py-5 text-[19px] font-black leading-[22.8px] text-white hover:bg-[#efc358]/90 [font-family:'Nunito',Helvetica]"
                >
                  <span>Start The Journey</span>
                  <ArrowRightIcon className="h-[22px] w-[22px]" />
                </Button>
                <button
                  type="button"
                  className="inline-flex items-center gap-3 rounded-full text-left transition-opacity hover:opacity-90"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0px_4px_4px_#00000024]">
                    <Play
                      className="h-[26px] w-[26px] fill-[#10878b] text-[#10878b]"
                      strokeWidth={2.5}
                    />
                  </span>

                  <span className="[font-family:'Nunito',Helvetica] text-[19px] font-black leading-[22.8px] tracking-[0] text-[#10878b] whitespace-nowrap">
                    Watch Demo
                  </span>
                </button>
              </div>
            </div>
            <div className="order-1 flex items-end justify-center self-end lg:order-2 lg:justify-end">
              <img
                className="h-auto w-full max-w-[400px] object-contain"
                alt="Child holding a Quran book"
                src="/images/hero-girl.png"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

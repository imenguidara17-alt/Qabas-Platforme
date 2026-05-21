import { Card, CardContent } from "../../../../components/ui/card";

const stats = [
  { value: "200+", label: "Happy kids" },
  { value: "15+", label: "Expert Teacher" },
  { value: "30+", label: "Programs" },
  { value: "50+", label: "Hours of Learning" },
];

export const KeyStatsSection = (): JSX.Element => {
  return (
    <section className="mt-[30px] w-full px-3 sm:px-4 md:px-[38px]">
      <Card className="relative w-full overflow-hidden rounded-[40px] border-0 bg-sand-cream shadow-none">
        <CardContent className="relative px-6 py-7 sm:px-8 sm:py-9 md:px-12 md:py-[41px] lg:px-16">
          <div className="grid grid-cols-2 gap-y-6 sm:gap-y-8 md:grid-cols-4 md:gap-x-8 lg:gap-x-14 xl:gap-x-20">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="flex min-w-0 flex-col items-center justify-center text-center"
              >
                <h3 className="mt-[-1.00px] font-display text-[42px] font-[number:var(--display-font-weight)] leading-[var(--display-line-height)] tracking-[var(--display-letter-spacing)] text-[#065567] [font-style:var(--display-font-style)] sm:text-[52px] md:text-[58px] lg:text-[length:var(--display-font-size)]">
                  {stat.value}
                </h3>
                <p className="font-heading-heading-4 text-[16px] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#0b3c49] [font-style:var(--heading-heading-4-font-style)] sm:text-[18px] md:text-[20px] lg:text-[length:var(--heading-heading-4-font-size)]">
                  {stat.label}
                </p>
              </article>
            ))}
          </div>
          <img
            className="pointer-events-none absolute right-0 top-0 h-[86px] w-[198px] object-contain"
            alt="Motif"
            src="/images/teal-swirl.svg"
          />
        </CardContent>
      </Card>
    </section>
  );
};

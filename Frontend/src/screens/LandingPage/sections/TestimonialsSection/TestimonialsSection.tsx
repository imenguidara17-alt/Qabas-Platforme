import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    quote:
      "My child is finally excited to learn Arabic. Qabas made it fun and easy!",
    author: "Sarah M. (UK)",
    image: "/ellipse-1.svg",
    imageFrame: "/ellipse-2.png",
    openingQuote: "/-.svg",
    closingQuote: "/--1.svg",
  },
];

const paginationDots = [{ active: false }, { active: true }, { active: false }];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="relative mt-20 w-full bg-white py-20">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="relative mb-4 flex items-center justify-center">
          <div className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
            Testimonials
          </div>
          <div className="absolute left-full top-[-8px] ml-2 flex h-[18px] w-5 rotate-[-0.43deg]">
            <div className="ml-[5.0px] mt-[9.2px] h-[12.01px] w-[2.07px] rotate-[-73.62deg] rounded-[20px] bg-[#f26649]" />
            <div className="ml-[2.1px] mt-[3.6px] h-[12.01px] w-[2.07px] rotate-[-42.91deg] rounded-[20px] bg-[#f26649]" />
            <div className="ml-[5.9px] mt-[0.1px] h-[12.01px] w-[2.07px] rotate-[3.83deg] rounded-[20px] bg-[#f26649]" />
          </div>
        </div>
        <h2 className="mb-12 text-center font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[var(--heading-heading-1-line-height)] tracking-[var(--heading-heading-1-letter-spacing)] [font-style:var(--heading-heading-1-font-style)] max-md:text-4xl">
          <span className="text-[#efc358]">Loved </span>
          <span className="text-[#065567]">by Kids</span>
          <span className="text-[#0b3c49]">, </span>
          <span className="text-[#efc358]">Trusted </span>
          <span className="text-[#065567]">by Parents</span>
        </h2>
        <div className="flex w-full items-center justify-between gap-4 lg:gap-6">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-16 w-16 shrink-0 rounded-full border-[#0b3c49]/30 bg-white text-tealed hover:bg-sky-teal/30 hover:text-tealed"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </Button>
          <div className="w-full max-w-[1007px]">
            {testimonials.map((testimonial, index) => (
              <Card
                key={`${testimonial.author}-${index}`}
                className="w-full rounded-[18px] border border-[#e9a998] bg-white shadow-none"
              >
                <CardContent className="p-6 sm:p-8 md:p-10">
                  <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-center">
                    <div className="order-2 flex w-full flex-1 md:order-1">
                      <article className="relative w-full max-w-[569px]">
                        <img
                          className="mb-5 h-[21px] w-[25px]"
                          alt="Opening quote"
                          src={testimonial.openingQuote}
                        />
                        <p className="mb-8 max-w-[530px] [font-family:'Noto_Sans_Arabic',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-tealed">
                          {testimonial.quote}
                        </p>
                        <div className="flex items-end justify-between gap-4">
                          <p className="font-heading-heading-3 text-[length:var(--heading-heading-3-font-size)] font-[number:var(--heading-heading-3-font-weight)] leading-[var(--heading-heading-3-line-height)] tracking-[var(--heading-heading-3-letter-spacing)] text-tealed [font-style:var(--heading-heading-3-font-style)]">
                            {testimonial.author}
                          </p>
                          <img
                            className="h-5 w-[25px]"
                            alt="Closing quote"
                            src={testimonial.closingQuote}
                          />
                        </div>
                      </article>
                    </div>
                    <div className="order-1 flex shrink-0 items-center justify-center md:order-2">
                      <div
                        className="flex h-[196px] w-[196px] items-center justify-start bg-[length:100%_100%] bg-no-repeat"
                        style={{
                          backgroundImage: `url(${testimonial.imageFrame})`,
                        }}
                      >
                        <img
                          className="ml-[47.1px] h-[178.64px] w-[148.95px]"
                          alt={testimonial.author}
                          src={testimonial.image}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button
            type="button"
            size="icon"
            className="h-16 w-16 shrink-0 rounded-full bg-primry-ocean text-white hover:bg-primry-ocean/90"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </Button>
        </div>
        <div className="mt-8 inline-flex items-center gap-2.5 p-2.5">
          {paginationDots.map((dot, index) => (
            <button
              key={`dot-${index}`}
              type="button"
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={dot.active ? "true" : "false"}
              className={`h-3 w-3 rounded-md ${
                dot.active ? "bg-primry-ocean" : "bg-sky-teal"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

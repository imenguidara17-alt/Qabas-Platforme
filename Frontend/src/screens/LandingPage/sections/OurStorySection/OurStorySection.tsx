import { Button } from "../../../../components/ui/button";

const storyParagraphs = [
  "Qabas was born from a simple truth: Arabic and Quran should never feel foreign to a child even when home is far away. We created a platform where language lives, and identity grows.",
  "Every lesson, every teacher, every moment is crafted to make your child feel proud of where they come from.",
];

export const OurStorySection = (): JSX.Element => {
  return (
    <section className="relative mt-[81.5px] w-full bg-white">
      <div className="mx-auto grid w-full max-w-[1438px] grid-cols-1 items-center gap-10 px-6 py-10 md:px-10 lg:grid-cols-[minmax(320px,620px)_minmax(320px,621px)] lg:gap-[70px] lg:px-[22px] lg:py-[17px]">
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[620px]">

            <img
              className="relative h-auto w-full object-contain"
              alt="Mother and child learning together"
              src="/images/story-photo.png"
            />
          </div>
        </div>
        <article className="flex max-w-[621px] flex-col items-start justify-center">
          <header className="mb-4 flex items-center gap-2">
            <span className="flex h-[18px] w-5 rotate-[-0.43deg] items-start">
              <span className="ml-[5.0px] mt-[9.2px] h-[12.01px] w-[2.07px] rotate-[-73.63deg] rounded-[20px] bg-[#f26649]" />
              <span className="ml-[2.1px] mt-[3.6px] h-[12.02px] w-[2.07px] rotate-[-42.92deg] rounded-[20px] bg-[#f26649]" />
              <span className="ml-[5.9px] mt-[0.1px] h-[12.02px] w-[2.07px] rotate-[3.83deg] rounded-[20px] bg-[#f26649]" />
            </span>
            <p className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#f26649] [font-style:var(--heading-heading-4-font-style)]">
              Our Story
            </p>
          </header>
          <h2 className="max-w-[570px] font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[var(--heading-heading-2-line-height)] tracking-[var(--heading-heading-2-letter-spacing)] [font-style:var(--heading-heading-2-font-style)]">
            <span className="text-[#065567]">
              A New Way to Connect Kids to Their{" "}
            </span>
            <span className="text-[#efc358]">Language &amp; Faith</span>
          </h2>
          <div className="mt-6 max-w-[621px] space-y-4 [font-family:'Noto_Sans_Arabic',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-[#0b3c49]">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-justify">
                {paragraph}
              </p>
            ))}
          </div>
          <Button
            type="button"
            className="mt-8 h-auto rounded-full border-[6px] border-solid border-[#10878b] bg-[#10878b] px-[30px] py-[10px] shadow-[0px_4px_8px_#cfe7e8] hover:bg-[#10878b]/90"
          >
            <span className="[font-family:'Nunito',Helvetica] text-[17px] font-extrabold leading-[20.4px] tracking-[0] text-white">
              Discover Our Story
            </span>
            <img
              className="h-5 w-5"
              alt="Arrow right"
              src="images/arrow-right.png"
            />
          </Button>
        </article>
      </div>
    </section>
  );
};

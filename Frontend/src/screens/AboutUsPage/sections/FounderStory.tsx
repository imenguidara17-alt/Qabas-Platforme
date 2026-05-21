import { Card, CardContent } from "../../../components/ui/card";

export const FounderStory = (): JSX.Element => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <Card className="overflow-hidden rounded-[60px] border-0 bg-sand-cream shadow-none">
          <CardContent className="flex flex-col items-stretch p-0 lg:flex-row lg:pl-[61px]">
            
            {/* Left Content Side */}
            <div className="flex flex-1 flex-col justify-center px-8 py-16 lg:py-24 lg:pr-10">
              <div className="flex flex-col items-start gap-8">
                
                {/* 1. Spark & Tagline Section (Heading 4) */}
                <div className="relative mb-4 pt-6">
                  <div className="absolute top-4 left-[-15px] flex h-5 w-6 pointer-events-none">
                    <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
                    <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
                    <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
                  </div>
                  <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)]  text-secondary-coral ">
                    The Story Behind Qabas
                  </span>
                </div>

                {/* 2. Main Title (Heading 2 - 36px/Extrabold per Design System) */}
                <h2 className="font-heading-heading-2 text-[#065567] text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-[var(--heading-heading-2-line-height)] ">
                  “ Making the Quran the light of <br /> every child’s heart. “
                </h2>

                {/* 3. Body Text (Body 1 - Noto Sans Arabic) */}
                <div className="body-body-1 space-y-6 text-tealed/90 text-[length:var(--body-body-1-font-size)] font-[number:var(--body-body-1-font-weight)] leading-[var(--body-body-1-line-height)] ]">
                  <p>
                    As a parent living in the diaspora, I struggled to find engaging
                    and relatable resources to teach my children Arabic and the Quran.
                    Traditional methods often felt rigid, and I could see my kids losing interest.
                  </p>
                  <p>
                    I realized that if we wanted our children to love their faith, we had
                    to teach it in a way that resonated with them through joy, stories,
                    and play. That realization was the seed for Qabas.
                  </p>
                  <p>
                    Today, our goal remains simple: lighting their path with knowledge
                    and love.
                  </p>
                </div>

                {/* 4. Founder Info (Heading 3 Style for Name) */}
                <div className="mt-4">
                  <p className="font-heading-heading-3 text-tealed text-[length:var(--heading-heading-3-font-size)] font-[number:var(--heading-heading-3-font-weight)] leading-[var(--heading-heading-3-line-height)]">
                    Zeineb ELKEFI
                  </p>
                  <p className="font-heading-heading-4 mt-1 text-xl font-medium text-slategray">
                    Founder & CEO Qabas
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Image with Background Blob */}
            <div className="relative flex flex-1 items-end justify-center overflow-hidden pt-10 lg:pt-20">
              {/* Image background blob */}
              <img
                className="absolute bottom-0 right-0 z-0 w-[115%] max-w-none translate-x-[10%] translate-y-[10%] object-contain opacity-40"
                src="/images/Vector-Blob.png" 
                alt=""
              />
              {/* Founder Foreground */}
              <img
                className="relative z-10 h-auto w-[85%] object-contain"
                src="/images/Founder.png" 
                alt="Zeineb ELKEFI"
              />
            </div>

          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FounderStory;
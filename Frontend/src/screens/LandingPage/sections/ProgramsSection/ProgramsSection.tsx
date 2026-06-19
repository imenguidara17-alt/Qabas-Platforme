import { ArrowRightIcon, BookOpen, Clock, Smile, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const programs = [
  {
    slug: "baraem-qabas",
    age: "Ages 3 - 5",
    title: "Baraem Qabas",
    description:
      "A playful introduction to Arabic through stories, sounds and activities.",
  },
  {
    slug: "rowad-qabas",
    age: "Ages 6 – 8",
    title: "Rowad Qabas",
    description:
      "Build strong reading and understanding skills with structured lessons.",
  },
  {
    slug: "baraem-qabas",
    age: "Ages 3 - 5",
    title: "Baraem Qabas",
    description:
      "Build strong reading and understanding skills with structured lessons.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 18, delay: i * 0.12 },
  }),
};

export const ProgramsSection = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <section className="relative mt-20 w-full overflow-hidden rounded-[40px] bg-sand-cream py-10 lg:py-12 lg:px-10">
      <img
        className="pointer-events-none absolute right-0 top-0 w-[220px] max-w-[36%] sm:w-[320px] lg:w-[450px]"
        alt="Motif"
        src="/images/motif-3.svg"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1364px] flex-col gap-16">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex max-w-[440px] flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="relative h-16 w-0 shrink-0">
                <span className="absolute left-[0px]  top-[10px] h-[14px] w-[2.5px] rotate-[-73deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[8px]  top-[3px]  h-[14px] w-[2.5px] rotate-[-43deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[19px] top-[0px]  h-[14px] w-[2.5px] rotate-[12deg]   rounded-full bg-[#f26649]" />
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
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="lg:mb-[-28px] lg:mr-8"
          >
            <Button
              onClick={() => navigate('/programs')}
              className="z-10 inline-flex h-[52px] w-fit shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#10878B] bg-transparent px-[30px] [font-family:'Nunito',Helvetica] text-[17px] font-extrabold text-[#10878B] hover:bg-[#10878B]/5"
            >
              Explore Programs
            </Button>
          </motion.div>
        </motion.header>

        {/* On mobile: horizontal scroll to preserve absolute-positioned card layout */}
        <div className="-mx-4 overflow-x-auto px-4 pb-4 md:mx-0 md:overflow-visible md:px-0 md:pb-0">
        <div className="flex w-max gap-[26px] md:w-auto md:grid md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program, index) => (
            <motion.article
              key={`${program.title}-${index}`}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 260, damping: 20 } }}
              className="relative"
            >
              <Badge className="absolute top-0 left-0 z-20 inline-flex h-7 rounded-full bg-sky-teal px-3 py-0 hover:bg-sky-teal">
                <span className="inline-flex items-center gap-1.5">
                  <Smile className="h-3.5 w-3.5 text-primry-ocean" strokeWidth={2} />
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
                      className="absolute left-5 top-0 h-[233px] w-[400px] rounded-[20px] object-cover"
                      alt="Program"
                      src="/images/Vector 9.png"
                    />
                    <div className="absolute left-[30px] top-[254px] flex h-7 w-[210px] items-center font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] text-[#065567] [font-style:var(--heading-heading-4-font-style)]">
                      {program.title}
                    </div>
                    <p className="absolute left-[30px] top-[282px] flex h-[69px] w-[calc(100%-60px)] items-center font-body-body text-[length:var(--body-body-font-size)] font-[number:var(--body-body-font-weight)] leading-[var(--body-body-line-height)] tracking-[var(--body-body-letter-spacing)] text-d-9d-9d-9 [font-style:var(--body-body-font-style)]">
                      {program.description}
                    </p>

                    {/* Icons row */}
                    <div className="absolute left-[30px] top-[362px] flex items-center gap-4">
                      <span className="flex items-center gap-1.5 font-body-body text-[length:var(--body-body-font-size)] text-[#065567]">
                        <BookOpen className="h-[18px] w-[18px] shrink-0 text-[#CFE7E8]" strokeWidth={1.8} />
                        5 Lessons
                      </span>
                      <span className="flex items-center gap-1.5 font-body-body text-[length:var(--body-body-font-size)] text-[#065567]">
                        <Clock className="h-[18px] w-[18px] shrink-0 text-[#CFE7E8]" strokeWidth={1.8} />
                        10 Weeks
                      </span>
                    </div>

                    <div className="absolute left-[30px] top-[423px] flex items-center gap-[3px]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={`star-${index}-${starIndex}`}
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.5}
                          fill={starIndex < 4 ? "#EFC358" : "none"}
                          color={starIndex < 4 ? "#EFC358" : "#D1D5DB"}
                        />
                      ))}
                    </div>
                    <motion.div
                      className="absolute left-[185px] top-[409px]"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <Button
                        onClick={() => navigate(`/programs/${program.slug}`)}
                        className="h-11 rounded-full bg-[#10878b] px-[22px] py-0 text-white hover:bg-[#10878b]"
                      >
                        <span className="[font-family:'Nunito',Helvetica] text-[15px] font-extrabold leading-[18px] tracking-[0]">
                          Explore Program
                        </span>
                        <ArrowRightIcon className="h-[18px] w-[18px]" />
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

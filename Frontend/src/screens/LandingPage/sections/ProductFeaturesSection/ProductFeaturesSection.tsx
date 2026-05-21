import { Card, CardContent } from "../../../../components/ui/card";

const topRowFeatures = [
  {
    label: "Audio Pronunciation",
    alt: "Micro",
    src: "images/micro.svg",
    textColor: "text-primry-ocean",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Interactive Quizzes",
    alt: "Quiz",
    src: "images/quiz.svg",
    textColor: "text-primry-ocean",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Live Sessions",
    alt: "Diffusion en direct",
    src: "images/diffusion-en-direct.svg",
    textColor: "text-primry-ocean",
    iconClassName: "w-10 h-10",
  },
  {
    label: "Gamified Rewards",
    alt: "Console",
    src: "images/console.svg",
    textColor: "text-primry-ocean",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Progress Tracking",
    alt: "Performance",
    src: "images/performance.png",
    textColor: "text-primry-ocean",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Audio Pronunciation",
    alt: "Micro",
    src: "images/micro.svg",
    textColor: "text-primry-ocean",
    iconClassName: "w-8 h-8",
  },
];

const bottomRowFeatures = [
  {
    label: "Audio Pronunciation",
    alt: "Micro",
    src: "images/micro.svg",
    textColor: "text-secondary-coral",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Interactive Quizzes",
    alt: "Quiz",
    src: "images/quiz.svg",
    textColor: "text-secondary-coral",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Live Sessions",
    alt: "Diffusion en direct",
    src: "images/diffusion-en-direct.svg",
    textColor: "text-secondary-coral",
    iconClassName: "w-10 h-10",
  },
  {
    label: "Gamified Rewards",
    alt: "Console",
    src: "images/console.svg",
    textColor: "text-secondary-coral",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Progress Tracking",
    alt: "Performance",
    src: "images/performance.png",
    textColor: "text-secondary-coral",
    iconClassName: "w-8 h-8",
  },
  {
    label: "Audio Pronunciation",
    alt: "Micro",
    src: "images/micro.svg",
    textColor: "text-secondary-coral",
    iconClassName: "w-8 h-8",
  },
];

export const ProductFeaturesSection = (): JSX.Element => {
  return (
    <section className="mt-6 w-full overflow-hidden bg-white">
      <Card className="border-0 bg-transparent shadow-none rounded-none">
        <CardContent className="px-0 py-0">
          <div className="flex min-h-[126px] flex-col justify-center gap-2">
            {[topRowFeatures, bottomRowFeatures].map((row, rowIndex) => (
              <div
                key={`feature-row-${rowIndex}`}
                className="w-full overflow-hidden"
              >
                <div
                  className={`flex min-w-max items-center gap-[30px] whitespace-nowrap ${rowIndex === 0 ? "pl-0 pt-[26px]" : "-ml-[93px] mr-[93px]"
                    }`}
                >
                  {row.map((feature, featureIndex) => (
                    <article
                      key={`feature-${rowIndex}-${featureIndex}`}
                      className="inline-flex flex-none items-center gap-3"
                    >
                      <img
                        className={`relative shrink-0 object-cover ${feature.iconClassName}`}
                        alt={feature.alt}
                        src={feature.src}
                      />
                      <p
                        className={`w-fit text-center font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] [font-style:var(--heading-heading-4-font-style)] ${feature.textColor}`}
                      >
                        {feature.label}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

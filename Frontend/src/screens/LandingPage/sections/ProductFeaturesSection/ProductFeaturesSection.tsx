const features = [
  { label: "Audio Pronunciation",  alt: "Micro",              src: "images/micro.svg",                 iconClassName: "w-8 h-8"  },
  { label: "Interactive Quizzes",  alt: "Quiz",               src: "images/quiz.svg",                  iconClassName: "w-8 h-8"  },
  { label: "Live Sessions",        alt: "Diffusion en direct", src: "images/diffusion-en-direct.svg",  iconClassName: "w-10 h-10" },
  { label: "Gamified Rewards",     alt: "Console",            src: "images/console.svg",               iconClassName: "w-8 h-8"  },
  { label: "Progress Tracking",    alt: "Performance",        src: "images/performance.png",           iconClassName: "w-8 h-8"  },
  { label: "Structured Lessons",   alt: "Lesson",             src: "images/micro.svg",                 iconClassName: "w-8 h-8"  },
];

/* Duplicate 4× so the loop is wide enough to scroll seamlessly */
const topItems    = [...features, ...features, ...features, ...features];
const bottomItems = [...features, ...features, ...features, ...features];

export const ProductFeaturesSection = (): JSX.Element => {
  return (
    <section className="mt-6 w-full overflow-hidden bg-white py-6">
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-left {
          animation: marquee-left 30s linear infinite;
        }
        .marquee-right {
          animation: marquee-right 30s linear infinite;
        }
        .marquee-left:hover,
        .marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="flex flex-col gap-4">

        {/* Row 1 — scrolls left → */}
        <div className="w-full overflow-hidden">
          <div className="marquee-left flex w-max items-center gap-8">
            {topItems.map((f, i) => (
              <article key={i} className="inline-flex flex-none items-center gap-3">
                <img
                  className={`shrink-0 object-contain ${f.iconClassName}`}
                  alt={f.alt}
                  src={f.src}
                />
                <p className="whitespace-nowrap font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] [font-style:var(--heading-heading-4-font-style)] text-[#065567]">
                  {f.label}
                </p>
                <span className="mx-2 text-[#CFE7E8] text-xl select-none">✦</span>
              </article>
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right ← (inverse) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-right flex w-max items-center gap-8">
            {bottomItems.map((f, i) => (
              <article key={i} className="inline-flex flex-none items-center gap-3">
                <img
                  className={`shrink-0 object-contain ${f.iconClassName}`}
                  alt={f.alt}
                  src={f.src}
                />
                <p className="whitespace-nowrap font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-[var(--heading-heading-4-line-height)] tracking-[var(--heading-heading-4-letter-spacing)] [font-style:var(--heading-heading-4-font-style)] text-secondary-coral">
                  {f.label}
                </p>
                <span className="mx-2 text-[#f26649]/30 text-xl select-none">✦</span>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

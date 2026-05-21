import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  itemCount: number;
  gradientClass: string;
  shadowClass: string;
}

const CategoryCard = ({
  title,
  description,
  itemCount,
  gradientClass,
  shadowClass,
}: CategoryCardProps) => (
  <div
    className={`group relative flex h-[271px] flex-col items-start rounded-[24px] p-6 transition-transform hover:-translate-y-2 ${gradientClass} ${shadowClass} w-full`}
  >
    {/* Icon Circle */}
    <div className="mb-4 h-[72px] w-[72px] rounded-full bg-white/90 backdrop-blur-sm shrink-0" />

    {/* Content Area */}
    <div className="flex flex-1 flex-col justify-between w-full">
      <div className="space-y-2">
        <h3 className="font-nunito text-white text-[22px] font-bold leading-tight">
          {title}
        </h3>
        {/* Using Body font family from Design System */}
        <p className="font-noto-arabic text-white/90 text-[16px] font-medium leading-snug">
          {description}
        </p>
      </div>

      {/* Footer Info */}
      <div className="flex w-full items-center justify-between pt-2">
        <span className="font-nunito text-[14px] font-extrabold uppercase tracking-wider text-white">
          {itemCount} ITEMS
        </span>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-white/40">
          <ArrowRight className="h-4 w-4 text-white" />
        </div>
      </div>
    </div>
  </div>
);

export const BrowseCategories = (): JSX.Element => {
  const categories = [
    {
      title: "Printable Activities",
      description: "Ready to print fun work sheets",
      itemCount: 28,
      gradientClass: "bg-[radial-gradient(224.62%_198.82%_at_93.11%_94.1%,_#4bbd97,_#dbf2ea)]",
      shadowClass: "shadow-[0px_16px_20px_rgba(75,_189,_151,_0.25)]",
    },
    {
      title: "Teaching Materials",
      description: "Lessons plans & teacher guides",
      itemCount: 28,
      gradientClass: "bg-[radial-gradient(201.18%_178.63%_at_88.52%_92.44%,_#f26649,_#f8baae)]",
      shadowClass: "shadow-[0px_16px_20px_rgba(242,_102,_73,_0.3)]",
    },
    {
      title: "Arabic Learning Tools",
      description: "Interactive card & visual aids",
      itemCount: 28,
      gradientClass: "bg-[radial-gradient(207.22%_184.12%_at_83.77%_90.59%,_#10878b,_#cfe7e8)]",
      shadowClass: "shadow-[0px_16px_20px_rgba(16,_135,_139,_0.25)]",
    },
    {
      title: "Free Resources",
      description: "Start learning at no cost",
      itemCount: 28,
      gradientClass: "bg-[radial-gradient(135.34%_120.66%_at_58.85%_62.55%,_#efc358,_#f9e7bc)]",
      shadowClass: "shadow-[0px_16px_20px_rgba(239,_195,_88,_0.25)]",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:px-[84px] lg:py-24">
      {/* Header Section */}
      <header className="mb-16 flex flex-col items-center text-center">
        {/* Spark & Tagline Section */}
        <div className="relative mb-4 pt-6">
          <div className="absolute top-4 left-[-20px] flex h-5 w-6 pointer-events-none">
            <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
            <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
            <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
          </div>
          <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-secondary-coral ">
            Categories
          </span>
        </div>

        {/* Main Title using Heading 1 from Design System */}
        <h1 className="font-heading-heading-1 text-tealed mb-6 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-tight ">
          What Are You Looking For?
        </h1>

        <p className="font-heading-heading-5 text-slategray mx-auto max-w-2xl [length:var(--heading-heading-5-font-size)] [number:var(--heading-heading-5-font-weight)] ">
          Explore our hand-picked collections, each designed to support a
          different stage of your child's learning journey.
        </p>
      </header>

      {/* Categories Grid - Forces 4 items on one line on desktop */}
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, index) => (
          <CategoryCard key={index} {...cat} />
        ))}
      </div>
    </section>
  );
};

export default BrowseCategories;
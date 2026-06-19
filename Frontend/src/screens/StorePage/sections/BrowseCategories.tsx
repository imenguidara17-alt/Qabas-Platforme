import { ArrowRight, Printer, BookOpen, Brain, Gift } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";

interface CategoryCardProps {
  title: string;
  description: string;
  itemCount: number;
  gradientClass: string;
  shadowClass: string;
  icon: ReactNode;
  filterKey: string;
  onClick: () => void;
}

const CategoryCard = ({
  title,
  description,
  itemCount,
  gradientClass,
  shadowClass,
  icon,
  onClick,
}: CategoryCardProps) => (
  <button
    onClick={onClick}
    className={`group relative flex h-[271px] w-full flex-col items-start rounded-[24px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:brightness-105 text-left ${gradientClass} ${shadowClass} focus:outline-none`}
  >
    {/* Icon Circle */}
    <div className="mb-4 h-[64px] w-[64px] sm:h-[72px] sm:w-[72px] rounded-full bg-white/90 backdrop-blur-sm shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
      {icon}
    </div>

    {/* Content Area */}
    <div className="flex flex-1 flex-col justify-between w-full">
      <div className="space-y-1 sm:space-y-2">
        <h3 className="font-['Nunito'] text-white text-[18px] sm:text-[22px] font-bold leading-tight">
          {title}
        </h3>
        <p className="font-['Noto_Sans_Arabic'] text-white/90 text-[13px] sm:text-[16px] font-medium leading-snug line-clamp-2">
          {description}
        </p>
      </div>

      {/* Footer */}
      <div className="flex w-full items-center justify-between pt-2">
        <span className="font-['Nunito'] text-[11px] sm:text-[14px] font-extrabold uppercase tracking-wider text-white">
          {itemCount} ITEMS
        </span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:bg-white/40 group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4 text-white" />
        </div>
      </div>
    </div>
  </button>
);

export const BrowseCategories = (): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (filterKey: string) => {
    if (location.pathname === "/store") {
      // Already on the store page — update the URL and scroll
      navigate(`/store?filter=${filterKey}`, { replace: true });
      setTimeout(() => {
        document.getElementById("resources-section")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      navigate(`/store?filter=${filterKey}`);
    }
  };

  const categories = [
    {
      title: "Printable Activities",
      description: "Ready to print fun worksheets",
      itemCount: 28,
      gradientClass: "bg-[#4BBD97]",
      shadowClass: "shadow-[0px_16px_20px_rgba(75,189,151,0.25)]",
      filterKey: "Printable",
      icon: <Printer className="h-7 w-7 text-[#4BBD97]" />,
    },
    {
      title: "Teaching Materials",
      description: "Lesson plans & teacher guides",
      itemCount: 28,
      gradientClass: "bg-[#f26649]",
      shadowClass: "shadow-[0px_16px_20px_rgba(242,102,73,0.3)]",
      filterKey: "Teaching",
      icon: <BookOpen className="h-7 w-7 text-[#f26649]" />,
    },
    {
      title: "Arabic Learning Tools",
      description: "Interactive cards & visual aids",
      itemCount: 28,
      gradientClass: "bg-[#10878b]",
      shadowClass: "shadow-[0px_16px_20px_rgba(16,135,139,0.25)]",
      filterKey: "Tools",
      icon: <Brain className="h-7 w-7 text-[#10878b]" />,
    },
    {
      title: "Free Resources",
      description: "Start learning at no cost",
      itemCount: 28,
      gradientClass: "bg-[#efc358]",
      shadowClass: "shadow-[0px_16px_20px_rgba(239,195,88,0.25)]",
      filterKey: "Free",
      icon: <Gift className="h-7 w-7 text-[#efc358]" />,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 px-4 sm:px-6 lg:px-[84px] lg:py-24">
      {/* Header */}
      <header className="mb-16 flex flex-col items-center text-center">
        <div className="relative mb-4 pt-6">
          <div className="absolute top-4 left-[-20px] flex h-5 w-6 pointer-events-none">
            <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
            <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
            <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
          </div>
          <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-secondary-coral">
            Categories
          </span>
        </div>

        <h1 className="font-heading-heading-2 text-[#065567] mb-6 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-tight">
          What Are You Looking For?
        </h1>

        <p className="font-heading-heading-5 text-[#065567] mx-auto max-w-2xl [length:var(--heading-heading-5-font-size)] [number:var(--heading-heading-5-font-weight)]">
          Explore our hand-picked collections, each designed to support a
          different stage of your child's learning journey.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-[12px] sm:gap-[18px] lg:grid-cols-4">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.filterKey}
            {...cat}
            onClick={() => handleCategoryClick(cat.filterKey)}
          />
        ))}
      </div>
    </section>
  );
};

export default BrowseCategories;

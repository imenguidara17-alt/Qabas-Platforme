"use client";
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ShoppingCart, Baby, Star } from "lucide-react";
import { Badge } from "../../../components/ui/badge";

interface ResourceProps {
  id: number;
  title: string;
  category: string; // "Printable Activities" | "Teaching Materials" | "Arabic Learning Resources" | "Free Resources"
  type: "Teaching" | "Printable" | "Tools" | "Free"; // Mappé sur filterOptions
  age: string;
  price: number;
  rating: string;
  image: string;
  description: string;
  slug?: string;
}

// Données enrichies pour tester efficacement le filtrage combiné
const resourcesData: ResourceProps[] = [
  {
    id: 1,
    title: "Arabic Alphabet Flash Cards",
    category: "Teaching Materials",
    type: "Teaching",
    age: "Ages 3 - 5",
    price: 23,
    rating: "4.8/5",
    image: "/images/product-1.svg",
    description: "Vibrant illustrated cards covering all 28 Arabic letters with clear handwriting strokes and example words.",
    slug: "arabic-alphabet-flash-cards"
  },
  {
    id: 2,
    title: "Arabic Writing Workbook ",
    category: "Printable Activities",
    type: "Printable",
    age: "Ages 3 - 5",
    price: 12,
    rating: "4.6/5",
    image: "/images/product-2.svg",
    description: "A comprehensive digital tracing book designed to guide kids through initial, medial, and final letter forms.",
    slug: "arabic-writing-workbook-level-1"
  },
  {
    id: 3,
    title: "Wooden Arabic Alphabet Puzzle",
    category: "Teaching Materials",
    type: "Teaching",
    age: "Ages 3 - 5",
    price: 34,
    rating: "4.9/5",
    image: "/images/product-3.svg",
    description: "Tactile, eco-friendly wooden puzzle board that helps young learners develop motor skills while mastering Arabic letters.",
    slug: "wooden-arabic-alphabet-puzzle"
  },
  {
    id: 4,
    title: "Arabic Grammar & Verbs Guide",
    category: "Arabic Learning Resources",
    type: "Tools",
    age: "Ages 10 - 12",
    price: 29,
    rating: "4.7/5",
    image: "/images/product-4.svg",
    description: "An interactive, visual layout guide breaking down complex Arabic root words, verb conjugations, and sentence structures.",
    slug: "arabic-grammar-verbs-guide"
  },
  {
    id: 5,
    title: "Daily Duas & Adhkar Kids Poster",
    category: "Free Resources",
    type: "Free",
    age: "All Ages",
    price: 0,
    rating: "4.5/5",
    image: "/images/product-5.svg",
    description: "A free downloadable high-resolution wall poster containing essential daily supplications with English transliteration.",
    slug: "daily-duas-adhkar-kids-poster"
  },
  {
    id: 6,
    title: "Arabic Vocabulary Memory Game",
    category: "Arabic Learning Resources",
    type: "Tools",
    age: "Ages 6 - 9",
    price: 19,
    rating: "4.4/5",
    image: "/images/product-6.svg",
    description: "A deck of 56 illustrated matching cards designed to naturally boost active vocabulary, actions, and noun recognition.",
    slug: "arabic-vocabulary-memory-game"
  }
];
const filterOptions = ["All", "Teaching", "Printable", "Tools", "Free"] as const;
const ageOptions = ["All Ages", "Ages 3 - 5", "Ages 6 - 9", "Ages 10 - 12"];
const priceOptions = ["Default", "Price: Low to High", "Price: High to Low", "Free Only"];

export const ResourcesSection = (): JSX.Element => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const getInitialFilter = (): typeof filterOptions[number] => {
    const param = searchParams.get("filter");
    return (filterOptions as readonly string[]).includes(param ?? "")
      ? (param as typeof filterOptions[number])
      : "All";
  };

  const [activeFilter, setActiveFilter] = useState<typeof filterOptions[number]>(getInitialFilter);
  const [selectedAge, setSelectedAge] = useState("All Ages");
  const [selectedPriceSort, setSelectedPriceSort] = useState("Price");

  const [isAgeOpen, setIsAgeOpen] = useState(false);
  const [isPriceOpen, setIsPriceOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const param = searchParams.get("filter");
    const next = (filterOptions as readonly string[]).includes(param ?? "")
      ? (param as typeof filterOptions[number])
      : "All";
    setActiveFilter(next);
    setCurrentPage(1);
  }, [searchParams]);

  // --- LOGIQUE DE FILTRAGE ET DE TRI SYNCHRONE ---
  const filteredResources = resourcesData
    .filter((resource) => {
      // 1. Filtrage par onglet principal (type de produit)
      if (activeFilter !== "All" && resource.type !== activeFilter) {
        return false;
      }
      // 2. Filtrage par tranche d'âge
      if (selectedAge !== "All Ages" && resource.age !== selectedAge) {
        return false;
      }
      // 3. Filtrage "Free Only" via le sélecteur de prix
      if (selectedPriceSort === "Free Only" && resource.price !== 0) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      // 4. Tri par prix
      if (selectedPriceSort === "Price: Low to High") {
        return a.price - b.price;
      }
      if (selectedPriceSort === "Price: High to Low") {
        return b.price - a.price;
      }
      return 0; // Tri par défaut (ordre de la liste)
    });

  return (
    <section id="resources-section" className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">
        
        {/* --- HEADER --- */}
        <div className="mb-12 text-left">
          <div className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              All Resources
            </span>
          </div>
          
          <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)] mb-14">
            Explore Our Resources
          </h2>

          {/* --- FILTERS & DROPDOWNS BAR --- */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-4">
            
            {/* Left: Main Filters */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 font-['Nunito'] font-[900] text-[#065567] text-[16px]">
                <SlidersHorizontal size={18} className="text-[#065567]" />
                <span>Filtres :</span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {filterOptions.map((tab) => {
                  const isActive = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => {
                        setActiveFilter(tab);
                        setCurrentPage(1); // Reset page lors du changement de filtre
                      }}
                      className={`
                        px-6 py-2.5 font-['Nunito'] font-bold text-[14px] transition-all duration-300 border outline-none
                        rounded-full shadow-sm
                        ${
                          isActive
                            ? "bg-[#10878B] border-[#10878B] text-white scale-105 shadow-md" 
                            : "bg-white border-[#065567]/20 text-[#065567] hover:bg-[#F0F9FA]"
                        }
                      `}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Interactive Dropdowns */}
            <div className="flex items-center gap-3 relative z-30">
              <div className="relative">
                <button 
                  onClick={() => { setIsAgeOpen(!isAgeOpen); setIsPriceOpen(false); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full border font-['Nunito'] font-bold text-[14px] text-[#065567] transition-all bg-white shadow-sm ${isAgeOpen ? "border-[#10878B] ring-2 ring-[#10878B]/20" : "border-[#065567]/20 hover:bg-[#F0F9FA]"}`}
                >
                  {selectedAge} 
                  <ChevronDown size={16} className={`transition-transform duration-200 ${isAgeOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isAgeOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white border border-[#E5F3F5] rounded-2xl shadow-xl overflow-hidden py-1"
                    >
                      {ageOptions.map((age) => (
                        <button
                          key={age}
                          onClick={() => { setSelectedAge(age); setIsAgeOpen(false); setCurrentPage(1); }}
                          className={`w-full text-left px-4 py-2.5 font-['Nunito'] text-[14px] transition-colors ${selectedAge === age ? "bg-[#F0F9FA] text-[#10878B] font-extrabold" : "text-[#065567] hover:bg-gray-50"}`}
                        >
                          {age}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <button 
                  onClick={() => { setIsPriceOpen(!isPriceOpen); setIsAgeOpen(false); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full border font-['Nunito'] font-bold text-[14px] text-[#065567] transition-all bg-white shadow-sm ${isPriceOpen ? "border-[#10878B] ring-2 ring-[#10878B]/20" : "border-[#065567]/20 hover:bg-[#F0F9FA]"}`}
                >
                  {selectedPriceSort === "Price" || selectedPriceSort === "Default" ? "Price" : selectedPriceSort} 
                  <ChevronDown size={16} className={`transition-transform duration-200 ${isPriceOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isPriceOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-52 bg-white border border-[#E5F3F5] rounded-2xl shadow-xl overflow-hidden py-1"
                    >
                      {priceOptions.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => { 
                            setSelectedPriceSort(opt === "Default" ? "Price" : opt); 
                            setIsPriceOpen(false); 
                            setCurrentPage(1); 
                          }}
                          className={`w-full text-left px-4 py-2.5 font-['Nunito'] text-[14px] transition-colors ${selectedPriceSort === opt || (opt === "Default" && selectedPriceSort === "Price") ? "bg-[#F0F9FA] text-[#10878B] font-extrabold" : "text-[#065567] hover:bg-gray-50"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>

        {/* --- RESOURCES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-[40px] pt-4 pb-16 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredResources.length > 0 ? (
              filteredResources.map((resource, idx) => (
                <motion.div
                  key={resource.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeInOut", delay: idx * 0.05 }}
                  className="flex justify-center"
                >
                  <div
                    onClick={() => navigate(`/products/${resource.id}`)}
                    onKeyDown={(e) => { if (e.key === "Enter") navigate(`/products/${resource.id}`); }}
                    role="link"
                    tabIndex={0}
                    className="group relative flex flex-col justify-between min-h-[460px] sm:min-h-[480px] max-w-[400px] w-full overflow-hidden rounded-[20px] bg-transparent shadow-[0_20px_50px_rgba(6,85,103,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(6,85,103,0.1)] cursor-pointer"
                  >
                    <img
                      className="absolute left-0 top-0 h-full w-full object-fill pointer-events-none"
                      alt="Vector background"
                      src="/images/Vector 8.svg"
                    />

                    {/* Top Image Container */}
                    <div className="relative h-[233px] w-full overflow-hidden rounded-[20px] shrink-0">
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        alt={resource.title}
                        src={resource.image}
                      />

                      <Badge className="absolute top-1 left-0 z-20 inline-flex h-7 rounded-full bg-[#E5F3F5] px-3 py-0 text-[#065567] shadow-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <Baby size={14} className="text-[#065567]" />
                          <span className="font-['Nunito'] text-[11px] font-bold leading-[13.2px] tracking-[0]">
                            {resource.age}
                          </span>
                        </span>
                      </Badge>

                      <Badge
                        variant="outline"
                        className="absolute top-4 right-4 z-20 bg-white border-0 text-[#065567] font-['Nunito'] font-extrabold text-[12px] px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 hover:bg-white"
                      >
                        <Star size={14} className="fill-[#E9C46A] text-[#E9C46A]" />
                        {resource.rating}
                      </Badge>
                    </div>

                    {/* Main Content Body Container */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between p-[30px] pt-5">
                      
                      {/* Upper Text Area */}
                      <div className="flex flex-col gap-3">
                        <div>
                          <Badge 
                            variant="outline" 
                            className="bg-transparent border-[#10878B]/40 hover:bg-transparent text-[#10878B] font-['Nunito'] font-bold text-[12px] px-4 py-1 rounded-full tracking-wide"
                          >
                            {resource.category}
                          </Badge>
                        </div>

                        <h3 className="font-['Nunito'] text-[24px] font-[900] text-[#065567] leading-tight">
                          {resource.title}
                        </h3>

                        <p className="font-['Noto_Sans_Arabic'] text-[14px] font-normal leading-[1.6] text-[#4A7D88]">
                          {resource.description}
                        </p>
                      </div>

                      {/* Lower Area (Price + Text-Only Action Button) */}
                      <div className="flex items-center justify-between pt-4">
                        <div className="flex items-center gap-1 font-['Nunito'] text-[24px] font-[900] text-[#065567]">
                          <span className="text-[18px] font-bold">$</span>
                          {resource.price}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); console.log("Add to cart:", resource.id); }}
                          className="inline-flex items-center gap-2 bg-transparent p-0 border-0 text-[15px] font-['Nunito'] font-[900] text-[#10878B] transition-colors hover:text-[#065567]"
                        >
                          Add to cart
                          <ShoppingCart size={16} className="transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>

                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center text-center py-16"
              >
                <p className="font-['Nunito'] text-[18px] font-bold text-[#065567]/60">
                  Aucune ressource ne correspond à vos critères de sélection.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- PAGINATION FOOTER --- */}
        <div className="flex items-center justify-center gap-2 pt-4 relative z-10">
          <button className="p-2 rounded-full border border-gray-100 text-gray-400 hover:bg-gray-50 transition-colors">
            <ChevronsLeft size={16} />
          </button>
          <button className="p-2 rounded-full border border-gray-100 text-gray-400 hover:bg-gray-50 transition-colors">
            <ChevronLeft size={16} />
          </button>
          {[1, 2, 3].map((page) => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 flex items-center justify-center rounded-full font-['Nunito'] font-bold text-[14px] transition-all ${currentPage === page ? "bg-[#10878B] text-white shadow-md scale-105" : "text-[#065567] hover:bg-gray-50"}`}
            >
              {page}
            </button>
          ))}
          <span className="text-gray-300 px-1">...</span>
          <button 
            onClick={() => setCurrentPage(10)}
            className={`w-9 h-9 flex items-center justify-center rounded-full font-['Nunito'] font-bold text-[14px] transition-all ${currentPage === 10 ? "bg-[#10878B] text-white shadow-md scale-105" : "text-[#065567] hover:bg-gray-50"}`}
          >
            10
          </button>
          <button className="p-2 rounded-full border border-gray-100 text-[#065567] hover:bg-gray-50 transition-colors">
            <ChevronRight size={16} />
          </button>
          <button className="p-2 rounded-full border border-gray-100 text-[#065567] hover:bg-gray-50 transition-colors">
            <ChevronsRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default ResourcesSection;
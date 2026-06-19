"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Plus, Minus, Baby, ArrowLeft } from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Link } from "react-router-dom";

// --- VARIANTES D'ANIMATION ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.6, 0.05, 0.01, 0.9] as const } 
  }
};

const imageVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.5, ease: "circOut" as const } },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, transition: { duration: 0.5 } }),
};

// --- LOGIQUE POUR LE TITRE AVEC <BR /> ---
interface ResourceProps {
  id: number;
  title: string;
  category: string;
  age: string;
  price: number;
  rating: string;
  reviewsCount?: number;
  image: string;
  description: string;
  slug: string;
}

type Props = {
  product: ResourceProps;
  images: string[];
};

const RenderTitle = ({ title }: { title: string }) => {
  const lines = title.split(/(?:\\r\\n|\\n|<br\s*\/?>)/g);
  return (
    <>
      {lines.map((line, index) => (
        <span key={index}>
          {line}
          {index !== lines.length - 1 && <br />}
        </span>
      ))}
    </>
  );
};

const DetailsSection = ({ product, images }: Props): JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const prev = () => {
    setDirection(-1);
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    setDirection(1);
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="mx-auto max-w-[1440px] px-6 pt-28 pb-16 lg:px-[75px]"
    >
      {/* Back Link */}
      <motion.div variants={fadeInUp} className="mb-10">
        <Link
          to="/store"
          className="inline-flex items-center gap-2 rounded-full border border-[#10878B]/30 bg-[#E5F3F5] px-5 py-2.5 font-['Nunito'] font-bold text-[15px] text-[#065567] transition-all hover:bg-[#10878B] hover:text-white hover:border-[#10878B]"
        >
          <ArrowLeft size={16} /> Back to Store
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-[70px] gap-y-10 items-start">
        
        {/* --- VISUAL COLUMN (Animation fluide de l'image) --- */}
        <motion.div variants={fadeInUp} className="space-y-6 w-full max-w-[680px] mx-auto lg:max-w-none">
          <div className="relative aspect-[1.12/1] w-full rounded-[32px] bg-[#F2F4F7] overflow-hidden flex items-center justify-center shadow-inner">
            <AnimatePresence custom={direction} initial={false} mode="wait">
              {images[activeIndex] ? (
                <motion.img
                  key={activeIndex}
                  src={images[activeIndex]}
                  custom={direction}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 h-full w-full bg-[#E5E9F0]" />
              )}
            </AnimatePresence>

            <Badge className="absolute top-6 left-6 z-20 h-8 rounded-full bg-[#D5EFF2] px-4 border-0 shadow-sm hover:bg-[#D5EFF2]">
              <span className="font-['Nunito'] text-[13px] font-bold text-[#065567]">{product.category}</span>
            </Badge>

            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 flex justify-between">
              <button onClick={prev} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#065567] shadow-lg active:scale-90 transition-transform">
                <ChevronLeft size={20} />
              </button>
              <button onClick={next} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#065567] shadow-lg active:scale-90 transition-transform">
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
              {images.map((_, i: number) => (
                <motion.span 
                  key={i} 
                  animate={{ width: activeIndex === i ? 24 : 10, backgroundColor: activeIndex === i ? "#10878B" : "rgba(16, 135, 139, 0.3)" }}
                  className="h-2.5 rounded-full" 
                />
              ))}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4">
            {images.map((img: string, idx: number) => (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setDirection(idx > activeIndex ? 1 : -1); setActiveIndex(idx); }}
                className={`aspect-[1.15/1] w-[110px] rounded-[20px] overflow-hidden border-2 transition-colors ${activeIndex === idx ? "border-[#065567]" : "border-transparent"}`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover rounded-[14px]" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* --- INFO COLUMN (Cascade d'animations) --- */}
        <div className="flex flex-col pt-2 lg:pt-6">
          
          <motion.h1 
            variants={fadeInUp} 
            className="font-['Nunito'] text-[42px] font-[900] text-[#065567] leading-[1.1] mb-6"
          >
            <RenderTitle title={product.title} />
          </motion.h1>

          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={`${i < 4 ? "fill-[#E9C46A] text-[#E9C46A]" : "text-gray-200"}`} />
              ))}
            </div>
            <span className="font-['Nunito'] text-[16px] font-bold text-[#065567] ml-2">{product.rating} ({product.reviewsCount} reviews)</span>
          </motion.div>

          <motion.div variants={fadeInUp} className="font-['Nunito'] text-[38px] font-[900] text-[#065567] mb-6">
            <span className="text-[34px] mr-1 font-extrabold">$</span>{product.price}
          </motion.div>

          <motion.div variants={fadeInUp} className="mb-6">
            <Badge className="h-[34px] rounded-full bg-[#10878B] px-4 border-0 hover:bg-[#10878B]">
              <span className="flex items-center gap-1.5 text-white">
                <Baby size={15} />
                <span className="font-['Nunito'] text-[13px] font-bold leading-none">{product.age}</span>
              </span>
            </Badge>
          </motion.div>

          <motion.p variants={fadeInUp} className="font-['Noto_Sans_Arabic'] text-[16px] font-normal leading-[1.7] text-[#4A7D88] mb-10 max-w-[550px]">
            {product.description}
          </motion.p>

          {/* Quantity & Button */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center gap-6 pt-4">
            <div className="flex items-center gap-4">
              <span className="font-['Nunito'] text-[16px] font-[900] text-[#065567]">Quantity</span>
              <div className="flex items-center h-[46px] rounded-full bg-[#E5F3F5] px-2 py-1">
                <motion.button whileTap={{ scale: 0.8 }} onClick={() => setQuantity(q => Math.max(1, q-1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#10878B] shadow-sm"><Minus size={14} /></motion.button>
                <span className="w-10 text-center font-['Nunito'] text-[16px] font-bold text-[#065567]">{quantity}</span>
                <motion.button whileTap={{ scale: 0.8 }} onClick={() => setQuantity(q => q+1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#10878B] shadow-sm"><Plus size={14} /></motion.button>
              </div>
            </div>

            <Button 
              asChild={false} 
              className="h-[48px] px-10 rounded-full bg-[#10878B] text-white font-['Nunito'] font-[900] text-[16px] flex items-center gap-2 shadow-lg hover:bg-[#10878B] active:scale-95 transition-transform"
            >
              <motion.span className="flex items-center gap-2">
                Add To Cart <ShoppingCart size={18} />
              </motion.span>
            </Button>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default DetailsSection;
"use client";
import { useRef, useEffect } from 'react';
import {
  motion, AnimatePresence, useInView,
  useMotionValue, useTransform, animate,
} from 'framer-motion';
import { Star, ShoppingCart, Baby, TrendingUp } from "lucide-react";
import { Badge } from "../../../components/ui/badge";

// ─── Types ────────────────────────────────────────────────────────────────────
interface BestSellerProps {
  id: number;
  title: string;
  age: string;
  price: number;
  rating: string;
  image: string;
  description: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const bestSellersData: BestSellerProps[] = [
  {
    id: 3,
    title: "Wooden Arabic Alphabet Puzzle",
    age: "Ages 3 - 5",
    price: 34,
    rating: "4.9/5",
    image: "/images/product-3.svg",
    description: "Tactile, eco-friendly wooden puzzle board that helps young learners develop motor skills while mastering Arabic letters.",
  },
  {
    id: 1,
    title: "Arabic Alphabet Flash Cards",
    age: "Ages 3 - 5",
    price: 23,
    rating: "4.8/5",
    image: "/images/product-1.svg",
    description: "Vibrant illustrated cards covering all 28 Arabic letters with clear handwriting strokes and example words.",
  },
  {
    id: 4,
    title: "Arabic Grammar & Verbs Guide",
    age: "Ages 10 - 12",
    price: 29,
    rating: "4.7/5",
    image: "/images/product-4.svg",
    description: "An interactive visual guide breaking down Arabic root words, verb conjugations, and sentence structures.",
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1] as const;

const headerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden:   { opacity: 0, y: 28 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const fadeLine = {
  hidden:   { opacity: 0, x: -20 },
  visible:  { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const cardsContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const cardItem = {
  hidden:  { opacity: 0, y: 60, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease } },
};

// ─── Animated price counter ───────────────────────────────────────────────────
function AnimatedPrice({ value, inView }: { value: number; inView: boolean }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(count, value, { duration: 1.1, ease: "easeOut" });
    return ctrl.stop;
  }, [inView, value, count]);

  return <motion.span>{rounded}</motion.span>;
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function BestSellerCard({ item, idx }: { item: BestSellerProps; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={cardItem}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="flex justify-center"
    >
      <div
        className="group relative flex flex-col w-[400px] bg-transparent rounded-[20px] overflow-hidden cursor-pointer"
        style={{
          boxShadow: "0 20px 50px rgba(6,85,103,0.07)",
          transition: "box-shadow 0.35s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = "0 32px 64px rgba(6,85,103,0.14)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = "0 20px 50px rgba(6,85,103,0.07)")
        }
      >
        {/* Card background */}
        <img
          className="absolute left-0 top-0 h-full w-full z-0 object-fill pointer-events-none"
          alt=""
          src="/images/Vector 8.svg"
        />

        {/* ── Image area ───────────────────────────────────────────────────── */}
        <div className="relative h-[233px] w-full shrink-0 rounded-t-[20px] overflow-hidden z-10">
          <motion.img
            className="h-full w-full object-cover"
            alt={item.title}
            src={item.image}
            whileHover={{ scale: 1.07 }}
            transition={{ duration: 0.5, ease }}
          />

          {/* Age badge */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 + idx * 0.1, duration: 0.4, ease }}
          >
            <Badge className="absolute top-1 left-0 z-20 inline-flex h-7 rounded-full bg-[#E5F3F5] px-3 py-0 border-0 hover:bg-[#E5F3F5] shadow-sm">
              <span className="inline-flex items-center gap-1.5">
                <Baby size={14} className="text-[#065567]" />
                <span className="font-['Nunito'] text-[11px] font-bold text-[#065567]">
                  {item.age}
                </span>
              </span>
            </Badge>
          </motion.div>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 + idx * 0.1, duration: 0.4, type: "spring", stiffness: 300 }}
          >
            <Badge
              variant="outline"
              className="absolute top-4 right-4 z-20 bg-white border-0 text-[#065567] font-['Nunito'] font-extrabold text-[12px] px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 hover:bg-white"
            >
              <Star size={14} className="fill-[#E9C46A] text-[#E9C46A]" />
              {item.rating}
            </Badge>
          </motion.div>

          {/* #1 Best Seller ribbon — first card only */}
          {idx === 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5, ease }}
              className="absolute bottom-3 right-4 z-20 flex items-center gap-1 rounded-full bg-[#f26649] px-3 py-1 shadow-md"
            >
              <TrendingUp size={12} className="text-white" />
              <span className="font-['Nunito'] text-[11px] font-extrabold text-white tracking-wide">
                #1 Best Seller
              </span>
            </motion.div>
          )}
        </div>

        {/* ── Content area — flex column, no more absolute positioning ──────── */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-[30px] pt-6 pb-6 gap-4">

          {/* Title + Description */}
          <div className="flex flex-col gap-2">
            <motion.h3
              className="font-['Nunito'] text-[22px] font-[900] text-[#065567] leading-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 + idx * 0.1, duration: 0.5, ease }}
            >
              {item.title}
            </motion.h3>

            <motion.p
              className="font-['Noto_Sans_Arabic'] text-[14px] font-normal leading-[1.6] text-[#4A7D88]"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.45 + idx * 0.1, duration: 0.6, ease }}
            >
              {item.description}
            </motion.p>
          </div>

          {/* Price + Add to cart */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E5F3F5]">
            <motion.div
              className="font-['Nunito'] text-[24px] font-[900] text-[#065567] flex items-end gap-0.5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + idx * 0.1, duration: 0.5, type: "spring", stiffness: 300 }}
            >
              <span className="text-[16px] font-bold mb-0.5">$</span>
              <AnimatedPrice value={item.price} inView={inView} />
            </motion.div>

            <motion.a
              href="#"
              className="relative flex items-center gap-2 font-['Nunito'] font-[900] text-[15px] text-[#10878B]"
              whileHover="hovered"
              initial="idle"
            >
              <motion.span
                variants={{ idle: { x: 0 }, hovered: { x: -2 } }}
                transition={{ duration: 0.2 }}
              >
                Add to cart
              </motion.span>
              <motion.span
                variants={{ idle: { x: 0, opacity: 0.6 }, hovered: { x: 4, opacity: 1 } }}
                transition={{ duration: 0.25, ease }}
              >
                <ShoppingCart size={16} />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export const BestSellerSection = (): JSX.Element => {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const headerInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">

        {/* ── Header ─────────────────────────────────────────────────────────── */}
        <motion.div
          className="mb-14 text-left"
          variants={headerContainer}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
        >
          {/* Label */}
          <motion.div variants={fadeLine} className="relative mb-4 pt-6">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg]   rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              Best Seller
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={fadeUp}
            className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)]"
          >
            Most Loved by Parents
          </motion.h2>

          {/* Animated underline accent */}
          <motion.div
            className="mt-3 h-[3px] w-0 rounded-full bg-gradient-to-r from-[#10878B] to-[#f26649]"
            animate={headerInView ? { width: 80 } : { width: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease }}
          />
        </motion.div>

        {/* ── Cards grid ─────────────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-[40px] pt-4"
          variants={cardsContainer}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
        >
          <AnimatePresence mode="popLayout">
            {bestSellersData.map((item, idx) => (
              <BestSellerCard key={item.id} item={item} idx={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default BestSellerSection;

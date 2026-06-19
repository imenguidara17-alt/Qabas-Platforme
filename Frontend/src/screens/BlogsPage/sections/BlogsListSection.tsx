"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../../../components/ui/badge";
import { blogsData, type BlogCategory } from "../data/blogsData";

const filterOptions = [
  "All",
  "Arabic Learning",
  "Quran & Tajweed",
  "Parenting Tips",
  "Activities",
  "Success Stories",
] as const;

const categoryBadgeColors: Record<BlogCategory, string> = {
  "Arabic Learning": "bg-[#CFE7E8] text-[#065567]",
  "Quran & Tajweed": "bg-[#E5F3F5] text-[#10878B]",
  "Parenting Tips": "bg-[#FEE9E4] text-[#f26649]",
  Activities: "bg-[#E8F8F3] text-[#4BBD97]",
  "Success Stories": "bg-[#FEF6E0] text-[#C28B00]",
};

const truncate = (text: string, max: number) =>
  text.length <= max ? text : text.slice(0, max).trim() + "...";

export const BlogsListSection = (): JSX.Element => {
  const [activeFilter, setActiveFilter] = useState<typeof filterOptions[number]>("All");

  const filtered =
    activeFilter === "All"
      ? blogsData
      : blogsData.filter((p) => p.category === activeFilter);

  return (
    <section className="bg-white py-8 pb-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">

        {/* Section header */}
        <div className="mb-12">
          <div className="relative mb-4 pt-6 inline-block">
            <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
            </div>
            <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
              All Articles
            </span>
          </div>

          <h2 className="font-heading-heading-2 text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] text-[#065567] leading-[var(--heading-heading-1-line-height)] mb-10">
            Explore Our Blog
          </h2>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 font-['Nunito'] font-[900] text-[#065567] text-[16px]">
              <SlidersHorizontal size={18} className="text-[#065567]" />
              <span>Filters :</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`
                      px-5 py-2 font-['Nunito'] font-bold text-[13px] transition-all duration-300 border-2 outline-none rounded-full
                      ${
                        isActive
                          ? "bg-[#10878B] border-[#10878B] text-white shadow-lg scale-105"
                          : "bg-transparent border-[#065567]/20 text-[#065567] hover:bg-[#CFE7E8] hover:border-[#CFE7E8]"
                      }
                    `}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px] min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <Link
                  to={`/blogs/${post.id}`}
                  className="group flex flex-col overflow-hidden rounded-[20px] bg-white border border-[#065567]/6 shadow-[0_8px_30px_rgba(6,85,103,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(6,85,103,0.12)] transition-all duration-300 h-full"
                >
                  {/* Colored top bar */}
                  <div
                    className="h-[5px] w-full shrink-0"
                    style={{ backgroundColor: post.accentColor }}
                  />

                  {/* Image */}
                  <div className="relative h-[200px] w-full shrink-0 overflow-hidden bg-[#CFE7E8]/30">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                    <Badge
                      className={`absolute bottom-4 left-4 z-10 font-['Nunito'] font-[700] text-[11px] px-3 py-1 rounded-full border-0 shadow-sm ${categoryBadgeColors[post.category]}`}
                    >
                      {post.category}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-['Nunito'] text-[20px] font-[900] text-[#065567] leading-snug">
                        {post.title}
                      </h3>
                      <p className="font-['Noto_Sans_Arabic'] text-[13px] font-normal text-[#4A7D88] leading-relaxed">
                        {truncate(post.excerpt, 90)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-5 mt-4 border-t border-[#065567]/6">
                      {/* Author */}
                      <div className="flex items-center gap-2.5">
                        <img
                          src={post.authorImage}
                          alt={post.author}
                          className="h-8 w-8 rounded-full object-cover ring-1 ring-[#065567]/10"
                        />
                        <div className="flex flex-col gap-0.5">
                          <span className="font-['Nunito'] text-[12px] font-[800] text-[#065567]">
                            {post.author}
                          </span>
                          <div className="flex items-center gap-1.5 text-[#4A7D88]">
                            <span className="font-['Nunito'] text-[11px]">{post.date}</span>
                            <span className="h-1 w-1 rounded-full bg-[#065567]/20" />
                            <div className="flex items-center gap-1">
                              <Clock size={10} />
                              <span className="font-['Nunito'] text-[11px]">{post.readTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-['Nunito'] font-[900] text-[13px] text-[#10878B] transition-transform duration-200 group-hover:translate-x-1 shrink-0">
                        Read
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
            <div className="h-16 w-16 rounded-full bg-[#CFE7E8] flex items-center justify-center">
              <span className="text-[28px]">📖</span>
            </div>
            <p className="font-['Nunito'] font-[800] text-[18px] text-[#065567]">
              No articles yet in this category
            </p>
            <p className="font-['Noto_Sans_Arabic'] text-[14px] text-[#4A7D88]">
              Check back soon — more posts are on the way!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

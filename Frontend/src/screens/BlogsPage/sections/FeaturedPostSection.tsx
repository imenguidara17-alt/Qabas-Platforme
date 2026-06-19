import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../../../components/ui/badge";
import { featuredPost } from "../data/blogsData";

export const FeaturedPostSection = (): JSX.Element => {
  return (
    <section className="bg-white py-16 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[75px]">

        {/* Section label */}
        <div className="relative mb-10 pt-6 inline-block">
          <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
            <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
            <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
          </div>
          <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
            Featured Post
          </span>
        </div>

        {/* Featured card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 18, delay: 0.1 }}
        >
          <Link
            to={`/blogs/${featuredPost.id}`}
            className="group relative flex flex-col lg:flex-row overflow-hidden rounded-[28px] bg-[#065567] min-h-[380px] shadow-[0_24px_60px_rgba(6,85,103,0.18)] hover:shadow-[0_32px_72px_rgba(6,85,103,0.25)] transition-shadow duration-300"
          >
            {/* Left: image */}
            <div className="relative lg:w-[45%] min-h-[280px] lg:min-h-auto shrink-0 overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#065567]/40" />

              {/* Editor badge */}
              <div className="absolute top-5 left-5 z-10">
                <Badge className="bg-[#EFC358] text-[#065567] font-['Nunito'] font-[800] text-[12px] px-3 py-1 rounded-full border-0 shadow-sm">
                  Editor's Pick
                </Badge>
              </div>
            </div>

            {/* Right: content */}
            <div className="flex flex-col justify-between p-8 lg:p-12 lg:w-[55%]">
              <div className="flex flex-col gap-5">
                <Badge className="w-fit bg-[#10878B] text-white font-['Nunito'] font-[700] text-[12px] px-4 py-1 rounded-full border-0">
                  {featuredPost.category}
                </Badge>

                <h2 className="font-['Nunito'] text-[28px] md:text-[36px] font-[900] text-white leading-tight">
                  {featuredPost.title}
                </h2>

                <p className="font-['Noto_Sans_Arabic'] text-[15px] md:text-[16px] font-normal text-white/80 leading-relaxed max-w-lg">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8 pt-6 border-t border-white/10">
                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={featuredPost.authorImage}
                    alt={featuredPost.author}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-['Nunito'] text-[14px] font-[800] text-white">
                      {featuredPost.author}
                    </span>
                    <div className="flex items-center gap-2 text-white/60">
                      <span className="font-['Nunito'] text-[12px]">{featuredPost.date}</span>
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span className="font-['Nunito'] text-[12px]">{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 font-['Nunito'] font-[900] text-[15px] text-[#EFC358] transition-transform duration-200 group-hover:translate-x-1">
                  Read Article
                  <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { Header, Footer } from "../../layouts";
import { NewsletterSection } from "../../layouts/NewsletterSection";
import { Badge } from "../../components/ui/badge";
import { blogsData, type BlogContent, type BlogCategory } from "../BlogsPage/data/blogsData";

const categoryBadgeColors: Record<BlogCategory, string> = {
  "Arabic Learning": "bg-[#CFE7E8] text-[#065567]",
  "Quran & Tajweed": "bg-[#E5F3F5] text-[#10878B]",
  "Parenting Tips": "bg-[#FEE9E4] text-[#f26649]",
  Activities: "bg-[#E8F8F3] text-[#4BBD97]",
  "Success Stories": "bg-[#FEF6E0] text-[#C28B00]",
};

const ContentBlock = ({ block }: { block: BlogContent }) => {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="font-['Noto_Sans_Arabic'] text-[17px] font-normal text-[#374151] leading-[1.85]">
          {block.text}
        </p>
      );
    case "heading":
      return (
        <h2 className="font-['Nunito'] text-[24px] font-[900] text-[#065567] mt-2">
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote className="relative border-l-4 border-[#10878B] pl-6 py-2 my-2 bg-[#E5F3F5]/40 rounded-r-xl">
          <p className="font-['Nunito'] text-[17px] font-[700] text-[#065567] italic leading-relaxed">
            "{block.text}"
          </p>
          {block.attribution && (
            <footer className="mt-2 font-['Nunito'] text-[13px] font-[600] text-[#10878B]">
              — {block.attribution}
            </footer>
          )}
        </blockquote>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-3 pl-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10878B] text-white mt-0.5">
                <span className="text-[10px] font-bold">✓</span>
              </span>
              <span className="font-['Noto_Sans_Arabic'] text-[16px] font-normal text-[#374151] leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
};

export const BlogDetailPage = (): JSX.Element => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const post = blogsData.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <main className="flex w-full flex-col overflow-x-hidden bg-white">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6">
          <div className="h-20 w-20 rounded-full bg-[#CFE7E8] flex items-center justify-center">
            <span className="text-[36px]">📖</span>
          </div>
          <h1 className="font-['Nunito'] text-[28px] font-[900] text-[#065567]">
            Article not found
          </h1>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 font-['Nunito'] font-[800] text-[15px] text-[#10878B] hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const relatedPosts = blogsData
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  const otherPosts = relatedPosts.length < 3
    ? [
        ...relatedPosts,
        ...blogsData
          .filter((p) => p.id !== post.id && p.category !== post.category)
          .slice(0, 3 - relatedPosts.length),
      ]
    : relatedPosts;

  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />

      {/* Hero image */}
      <div className="relative w-full h-[320px] md:h-[480px] overflow-hidden mt-[78px]">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#065567]/80 via-[#065567]/30 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate("/blogs")}
          className="absolute top-6 left-6 md:left-12 z-10 inline-flex items-center gap-2 font-['Nunito'] font-[800] text-[14px] text-white bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/25 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </button>

        {/* Category badge over image */}
        <div className="absolute bottom-8 left-6 md:left-12 z-10">
          <Badge
            className={`font-['Nunito'] font-[700] text-[12px] px-4 py-1.5 rounded-full border-0 shadow-md ${categoryBadgeColors[post.category]}`}
          >
            {post.category}
          </Badge>
        </div>
      </div>

      {/* Article body */}
      <article className="mx-auto w-full max-w-[860px] px-6 md:px-8 pt-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="flex flex-col gap-8"
        >
          {/* Title */}
          <h1 className="font-['Nunito'] text-[32px] md:text-[44px] font-[900] text-[#065567] leading-tight">
            {post.title}
          </h1>

          {/* Author + meta */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-8 border-b border-[#065567]/8">
            <div className="flex items-center gap-3">
              <img
                src={post.authorImage}
                alt={post.author}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-[#CFE7E8]"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-['Nunito'] text-[15px] font-[800] text-[#065567]">
                  {post.author}
                </span>
                <span className="font-['Noto_Sans_Arabic'] text-[12px] text-[#4A7D88] leading-snug max-w-[280px]">
                  {post.authorBio}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:ml-auto text-[#4A7D88]">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span className="font-['Nunito'] text-[13px]">{post.date}</span>
              </div>
              <span className="h-1 w-1 rounded-full bg-[#065567]/20" />
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                <span className="font-['Nunito'] text-[13px]">{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Excerpt lead */}
          <p className="font-['Nunito'] text-[19px] font-[700] text-[#065567]/80 leading-relaxed border-l-4 border-[#EFC358] pl-5">
            {post.excerpt}
          </p>

          {/* Content blocks */}
          <div className="flex flex-col gap-6">
            {post.content.map((block, i) => (
              <ContentBlock key={i} block={block} />
            ))}
          </div>

          {/* Bottom nav */}
          <div className="flex items-center justify-between pt-8 mt-4 border-t border-[#065567]/8">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 font-['Nunito'] font-[800] text-[14px] text-[#065567] hover:text-[#10878B] transition-colors"
            >
              <ArrowLeft size={16} />
              All Articles
            </Link>
            <span className="font-['Nunito'] text-[13px] text-[#4A7D88]">
              {post.readTime}
            </span>
          </div>
        </motion.div>
      </article>

      {/* Related articles */}
      {otherPosts.length > 0 && (
        <section className="bg-[#F7FBFC] py-16 px-6 lg:px-[75px]">
          <div className="mx-auto max-w-[1440px]">
            {/* Label */}
            <div className="relative mb-10 pt-6 inline-block">
              <div className="absolute top-4 left-[-10px] flex h-5 w-6 pointer-events-none">
                <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-[#f26649]" />
                <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-[#f26649]" />
              </div>
              <span className="font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-[#f26649] tracking-[0.2em]">
                Keep Reading
              </span>
            </div>

            <h2 className="font-['Nunito'] text-[30px] font-[900] text-[#065567] mb-10">
              You Might Also Like
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
              {otherPosts.map((related, idx) => (
                <motion.div
                  key={related.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, type: "spring", stiffness: 80, damping: 18 }}
                >
                  <Link
                    to={`/blogs/${related.id}`}
                    className="group flex flex-col overflow-hidden rounded-[20px] bg-white border border-[#065567]/6 shadow-[0_8px_30px_rgba(6,85,103,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(6,85,103,0.12)] transition-all duration-300 h-full"
                  >
                    <div
                      className="h-[5px] w-full shrink-0"
                      style={{ backgroundColor: related.accentColor }}
                    />
                    <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#CFE7E8]/30">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      <Badge
                        className={`absolute bottom-3 left-3 z-10 font-['Nunito'] font-[700] text-[11px] px-3 py-1 rounded-full border-0 shadow-sm ${categoryBadgeColors[related.category]}`}
                      >
                        {related.category}
                      </Badge>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <h3 className="font-['Nunito'] text-[17px] font-[900] text-[#065567] leading-snug mb-3">
                        {related.title}
                      </h3>
                      <div className="flex items-center justify-between pt-4 border-t border-[#065567]/6">
                        <div className="flex items-center gap-2">
                          <img
                            src={related.authorImage}
                            alt={related.author}
                            className="h-7 w-7 rounded-full object-cover ring-1 ring-[#065567]/10"
                          />
                          <div className="flex items-center gap-1.5 text-[#4A7D88]">
                            <span className="font-['Nunito'] text-[11px] font-[700] text-[#065567]">
                              {related.author}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[#065567]/20" />
                            <Clock size={10} className="text-[#4A7D88]" />
                            <span className="font-['Nunito'] text-[11px]">{related.readTime}</span>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 font-['Nunito'] font-[900] text-[12px] text-[#10878B] transition-transform duration-200 group-hover:translate-x-1 shrink-0">
                          Read <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
      <Footer />
    </main>
  );
};

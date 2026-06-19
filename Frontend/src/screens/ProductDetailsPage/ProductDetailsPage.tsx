"use client";

import { Link, useParams } from "react-router-dom";
import { Header, Footer } from "../../layouts";
import DetailsSection from "./sections/DetailsSection";
import KidProductReviewsSection from "./sections/KidProductReviewsSection";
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

const resourcesData: ResourceProps[] = [
  {
    id: 1,
    title: "Arabic Alphabet\nFlash Cards",
    category: "Teaching Materials",
    age: "Ages 3 - 5",
    price: 23,
    rating: "4.8",
    reviewsCount: 312,
    image: "/images/product-1.svg",
    description:
      "Vibrant illustrated cards covering all 28 Arabic letters with clear handwriting strokes and example words. Each card pairs a letter with a familiar object, helping young learners build vocabulary naturally through visual association and repetition.",
    slug: "arabic-alphabet-flash-cards",
  },
  {
    id: 2,
    title: "Arabic Writing\nWorkbook",
    category: "Printable Activities",
    age: "Ages 3 - 5",
    price: 12,
    rating: "4.6",
    reviewsCount: 198,
    image: "/images/product-2.svg",
    description:
      "A comprehensive digital tracing workbook designed to guide kids through initial, medial, and final letter forms. Step-by-step stroke guides and wide tracing lines build muscle memory and correct pen habits from the very first lesson.",
    slug: "arabic-writing-workbook-level-1",
  },
  {
    id: 3,
    title: "Wooden Arabic\nAlphabet Puzzle",
    category: "Teaching Materials",
    age: "Ages 3 - 5",
    price: 34,
    rating: "4.9",
    reviewsCount: 425,
    image: "/images/product-3.svg",
    description:
      "Tactile, eco-friendly wooden puzzle board that helps young learners develop fine motor skills while mastering all 28 Arabic letters. Safe non-toxic paint, smooth sanded edges, and a self-correcting tray make solo play and parent-guided sessions equally rewarding.",
    slug: "wooden-arabic-alphabet-puzzle",
  },
  {
    id: 4,
    title: "Arabic Grammar\n& Verbs Guide",
    category: "Arabic Learning Resources",
    age: "Ages 10 - 12",
    price: 29,
    rating: "4.7",
    reviewsCount: 147,
    image: "/images/product-4.svg",
    description:
      "An interactive, visually rich reference guide breaking down complex Arabic root words, verb conjugations, and sentence structures. Color-coded charts, real-world example sentences, and mnemonic devices make grammar approachable and retention long-lasting.",
    slug: "arabic-grammar-verbs-guide",
  },
  {
    id: 5,
    title: "Daily Duas &\nAdhkar Kids Poster",
    category: "Free Resources",
    age: "All Ages",
    price: 0,
    rating: "4.5",
    reviewsCount: 530,
    image: "/images/product-5.svg",
    description:
      "A free high-resolution downloadable wall poster containing essential daily supplications with Arabic text, English transliteration, and meaning. Beautifully illustrated with child-friendly artwork to encourage consistent daily dhikr habits from an early age.",
    slug: "daily-duas-adhkar-kids-poster",
  },
  {
    id: 6,
    title: "Arabic Vocabulary\nMemory Game",
    category: "Arabic Learning Resources",
    age: "Ages 6 - 9",
    price: 19,
    rating: "4.4",
    reviewsCount: 263,
    image: "/images/product-6.svg",
    description:
      "A deck of 56 illustrated matching cards designed to naturally boost active vocabulary through play. Thematic sets cover actions, animals, food, and household items — perfect for group games, classroom activities, or family game nights.",
    slug: "arabic-vocabulary-memory-game",
  },
];

export const ProductDetailsPage = (): JSX.Element => {
  const params = useParams();
  const productId = params.productId ?? "";

  const product = resourcesData.find(
    (item) => String(item.id) === productId || item.slug === productId,
  );

  if (!product) {
    return (
      <main className="min-h-screen bg-white text-slate-900">
        <Header />
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#10878B]">
            Product not found
          </p>
          <h1 className="mb-6 text-3xl font-extrabold text-[#065567]">
            We couldn&apos;t find that resource.
          </h1>
          <p className="mb-8 text-base leading-7 text-[#4A7D88]">
            The resource ID or slug you followed does not exist. Please return to the store and choose another item.
          </p>
          <Link
            to="/store"
            className="inline-flex items-center justify-center rounded-full bg-[#10878B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0f6a71]"
          >
            Back to Store
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const images = [
    "/images/product-detail-1.png",
    "/images/product-detail-2.png",
    "/images/product-detail-3.png",
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <DetailsSection product={product} images={images} />
      <KidProductReviewsSection />
      <Footer />
    </main>
  );
};

export default ProductDetailsPage;
"use client";

import { Link, useParams } from "react-router-dom";
import { Header, Footer } from "../../layouts";
import ProgramHeroSection from "./sections/ProgramHeroSection";
import OverviewSection from "./sections/OverviewSection";
import CurriculumSection from "./sections/CurriculumSection";
import SessionsSection from "./sections/SessionsSection";
import TeacherSection from "./sections/TeacherSection";
import ProgramReviewSection from "./sections/ProgramReviewSection";

interface ProgramProps {
  id: number;
  title: string;
  age: string;
  price: number;
  rating: string;
  image: string;
  description: string;
  lessons: number;
  weeks: number;
  features: string[];
  slug: string;
}

const programsData: ProgramProps[] = [
  {
    id: 1,
    title: "Baraem Qabas",
    age: "Ages 3-5",
    price: 23,
    rating: "4.5/5",
    image: "/images/Vector 9.png",
    description: "A playful introduction to Arabic through stories, sounds, and activities.",
    lessons: 5,
    weeks: 10,
    features: [
      "Learn through songs & rhymes",
      "28 alphabet letters, step by step",
      "Short 10-min animated lessons"
    ],
    slug: "baraem-qabas"
  },
  {
    id: 2,
    title: "Rowad Qabas",
    age: "Ages 6-9",
    price: 29,
    rating: "4.7/5",
    image: "/images/Vector 9.png",
    description: "Build early reading and Arabic fluency with gentle practice and stories.",
    lessons: 8,
    weeks: 12,
    features: [
      "Interactive reading sessions",
      "Practice writing Arabic letters",
      "Fun review games"
    ],
    slug: "rowad-qabas"
  }
];

export const ProgramDetailsPage = (): JSX.Element => {
  const params = useParams();
  const programId = params.programId ?? "";

  const program = programsData.find(
    (item) => String(item.id) === programId || item.slug === programId,
  );

  if (!program) {
    return (
      <main className="min-h-screen bg-white text-slate-900">
        <Header />
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#10878B]">
            Program not found
          </p>
          <h1 className="mb-6 text-3xl font-extrabold text-[#065567]">
            We couldn&apos;t find that program.
          </h1>
          <p className="mb-8 text-base leading-7 text-[#4A7D88]">
            The program ID or slug you followed does not exist. Please return to the programs page and choose another program.
          </p>
          <Link
            to="/programs"
            className="inline-flex items-center justify-center rounded-full bg-[#10878B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0f6a71]"
          >
            Back to Programs
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ProgramHeroSection />
      <OverviewSection
        program={program}
        components={{
          Curriculum: CurriculumSection,
          Sessions: SessionsSection,
          Teacher: TeacherSection,
          Reviews: ProgramReviewSection,
        }}
      />
      <Footer />
    </main>
  );
};

export default ProgramDetailsPage;

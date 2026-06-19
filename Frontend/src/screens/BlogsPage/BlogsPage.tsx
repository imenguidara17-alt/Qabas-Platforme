import { Header, Footer } from "../../layouts";
import { PageHero } from "../../components/PageHero";
import { NewsletterSection } from "../../layouts/NewsletterSection";
import { FeaturedPostSection } from "./sections/FeaturedPostSection";
import { BlogsListSection } from "./sections/BlogsListSection";

export const BlogsPage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <PageHero
        title="Our Blog"
        subtitle="Stories, tips, and insights to support your child's Arabic & Quran journey"
        buttonText="Explore Articles"
        onButtonClick={() =>
          document.getElementById("blogs-list")?.scrollIntoView({ behavior: "smooth" })
        }
      />
      <FeaturedPostSection />
      <div id="blogs-list">
        <BlogsListSection />
      </div>
      <NewsletterSection />
      <Footer />
    </main>
  );
};

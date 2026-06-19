import { Header, Footer } from "../../layouts";
import { StoreHero } from "./sections/StoreHero";
import { BrowseCategories } from "../StorePage/sections/BrowseCategories";
import { ResourcesSection } from "./sections/ResourcesSection";
import { BestSellerSection } from "./sections/BestSellerSection";
import { NewsletterSection } from "../../layouts/NewsletterSection";
export const StorePage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <StoreHero />
      <BrowseCategories />
      <ResourcesSection />
      <BestSellerSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
};

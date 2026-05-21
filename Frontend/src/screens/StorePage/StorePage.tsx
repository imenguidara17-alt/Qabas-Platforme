import { Header, Footer } from "../../layouts";
import { BrowseCategories } from "../StorePage/sections/BrowseCategories";

export const StorePage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <BrowseCategories/>
      <Footer />
    </main>
  );
};

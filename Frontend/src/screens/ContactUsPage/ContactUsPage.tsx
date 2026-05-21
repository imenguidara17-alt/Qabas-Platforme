import { Header, Footer } from "../../layouts";
import { ContactHeroSection } from "./sections/ContactHeroSection";
import { GetInTouchSection } from "./sections/GetInTouchSection";
import { FAQSection } from "./sections/FAQSection";
import {NewsletterSection} from "../../layouts/NewsletterSection";

export const ContactUsPage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <ContactHeroSection />
      <GetInTouchSection />
      <FAQSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
};

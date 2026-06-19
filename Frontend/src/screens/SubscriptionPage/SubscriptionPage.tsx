"use client";

import { Header, Footer } from "../../layouts";
import SubscriptionHero from "./sections/SubscriptionHero";
import PriceSection from "./sections/PriceSection";
import {FAQSection} from "../ContactUsPage/sections/FAQSection";
const SubscriptionPage = (): JSX.Element => {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SubscriptionHero />
      <PriceSection />
    <FAQSection />
      <Footer />
    </main>
  );
};

export default SubscriptionPage;
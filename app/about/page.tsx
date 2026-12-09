import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header/Header";
import AboutHero from "@/components/about/AboutHero/AboutHero";
import AboutStorySection from "@/components/about/AboutStorySection/AboutStorySection";
import HorizontalWords from "@/components/home/HorizontalWords/HorizontalWords";
import StatsSection from "@/components/home/StatsSection/StatsSection";
import FeaturedWorkSection from "@/components/home/FeaturedWorkSection/FeaturedWorkSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import AboutFaqSection from "@/components/about/AboutFaqSection/AboutFaqSection";
import ProudClientsSection from "@/components/home/ProudClientsSection/ProudClientsSection";
import FooterSection from "@/components/layout/Footer/FooterSection";
export const metadata: Metadata = pageMetadata({
  title: "About Graphic Wolves | Branding & Web Design Agency",
  description:
    "Meet Graphic Wolves: a team of 20 designers and developers building brands, websites and Shopify stores for 50+ growing businesses.",
  path: "/about",
});

export default function About() {
  return (
    <main>
      <Header variant="light" />
      <AboutHero />
      {/* <HorizontalWords />  */}
      <StatsSection />
      <AboutStorySection />
      <FeaturedWorkSection />
      <ReviewsSection />
      <AboutFaqSection />
      <ProudClientsSection />
      <FooterSection />
    </main>
  );
}

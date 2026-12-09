import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero/Hero";
import HorizontalWords from "@/components/home/HorizontalWords/HorizontalWords";
import FutureSection from "@/components/home/FutureSection/FutureSection";
import StatsSection from "@/components/home/StatsSection/StatsSection";
import ExpertiseSection from "@/components/home/ExpertiseSection/ExpertiseSection";
import ServicesSection from "@/components/home/ServicesSection/ServicesSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import FeaturedWorkSection from "@/components/home/FeaturedWorkSection/FeaturedWorkSection";
import ProudClientsSection from "@/components/home/ProudClientsSection/ProudClientsSection";
import FooterSection from "@/components/layout/Footer/FooterSection";

export const metadata: Metadata = pageMetadata({
  title: "Top Digital Design Agency | Graphic Wolves",
  description:
    "Graphic Wolves is a digital design agency for brand identity, custom websites and Shopify stores. 50+ brands built and grown by a team of 20.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HorizontalWords />
      <FutureSection />
      <StatsSection />
      <ExpertiseSection />
      <ServicesSection />
      <ReviewsSection showHeading />
      <FeaturedWorkSection />
      <ProudClientsSection />
      <FooterSection />
    </main>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header/Header";
import OurWorkHero from "@/components/our-work/OurWorkHero/OurWorkHero";
import OurWorkProjectsSection from "@/components/our-work/OurWorkProjectsSection/OurWorkProjectsSection";
import FeaturedWorkSection from "@/components/our-work/FeaturedWorkSection/FeaturedWorkSection";
import ServicesSection from "@/components/home/ServicesSection/ServicesSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import ProudClientsSection from "@/components/home/ProudClientsSection/ProudClientsSection";
import AboutFaqSection from "@/components/about/AboutFaqSection/AboutFaqSection";
import FooterSection from "@/components/layout/Footer/FooterSection";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Branding & Website Case Studies | Graphic Wolves",
  description:
    "Branding, website and Shopify case studies from Graphic Wolves: the problem, what we built and what changed for each client.",
  path: "/our-work",
});

export default function OurWorkPage() {
  return (
    <main>
      <Header variant="light" />
      <OurWorkHero />
      <OurWorkProjectsSection />
      <FeaturedWorkSection />
      <ServicesSection />
      <ReviewsSection />
      <ProudClientsSection />
      <AboutFaqSection />
      <FooterSection />
    </main>
  );
}
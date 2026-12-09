import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServiceDetails from "@/components/services/ServiceDetails/ServiceDetails";
import { SERVICE_CONTENT } from "@/lib/service-content";
import Header from "@/components/layout/Header/Header";
import BrandingHero from "@/components/services/Branding/BrandingHero/BrandingHero";
import BrandStatementSection from "@/components/services/Branding/BrandStatementSection/BrandStatementSection";
import ToolsTechnologiesSection from "@/components/services/Branding/ToolsTechnologiesSection/ToolsTechnologiesSection";
import BrandingFeaturedWork from "@/components/services/Branding/BrandingFeaturedWork/BrandingFeaturedWork";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import FooterSection from "@/components/layout/Footer/FooterSection";

export const metadata: Metadata = pageMetadata({
  title: "Brand Identity Design Services | Graphic Wolves",
  description:
    "Brand strategy, logo design, visual identity and rebranding from Graphic Wolves, built to make your business look as good as it is.",
  path: "/services/branding",
  keywords: [
    "brand identity design services",
    "brand strategy agency",
    "logo design agency",
    "rebranding agency",
    "brand positioning agency",
    "startup branding agency",
  ],
});

export default function BrandingPage() {
  return (
    <main>
      <Header />
      <BrandingHero />
      <BrandStatementSection />
      <ToolsTechnologiesSection />
      <BrandingFeaturedWork />
      <ServiceDetails content={SERVICE_CONTENT["branding"]} id="branding" />
      <ReviewsSection />
      <FooterSection />
    </main>
  );
}
// app/services/web-development/page.tsx

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServiceDetails from "@/components/services/ServiceDetails/ServiceDetails";
import { SERVICE_CONTENT } from "@/lib/service-content";
import Header from "@/components/layout/Header/Header";
import WebDevelopmentHero from "@/components/services/web-development/WebDevelopmentHero/WebDevelopmentHero";
import TrustedCompaniesSection from "@/components/services/web-development/TrustedCompaniesSection/TrustedCompaniesSection";
import OurProcessSection from "@/components/services/web-development/OurProcessSection/OurProcessSection";
import DevelopersLoveSection from "@/components/services/web-development/DevelopersLoveSection/DevelopersLoveSection";
import SmartIntegrationsSection from "@/components/services/web-development/SmartIntegrationsSection/SmartIntegrationsSection";
import FeaturedWorkSection from "@/components/services/web-development/FeaturedWorkSection/FeaturedWorkSection";
import FooterSection from "@/components/layout/Footer/FooterSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";

export const metadata: Metadata = pageMetadata({
  title: "Custom Website Design & Development | Graphic Wolves",
  description:
    "Custom website design and development in Webflow, Next.js and WordPress: fast, SEO-ready sites your team can update without a developer.",
  path: "/services/web-development",
  keywords: ["custom web development services","web development agency","website design and development company","website development company","business website development"],
});

export default function WebDevelopmentPage() {
  return (
    <main>
      <Header />

      <WebDevelopmentHero />
      <TrustedCompaniesSection />
      <DevelopersLoveSection />
      <OurProcessSection />
      <SmartIntegrationsSection />
      <FeaturedWorkSection />
      <ServiceDetails content={SERVICE_CONTENT["web-development"]} id="web-development" />
      <ReviewsSection />
      <FooterSection />
    </main>
  );
}
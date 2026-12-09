import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServiceDetails from "@/components/services/ServiceDetails/ServiceDetails";
import { SERVICE_CONTENT } from "@/lib/service-content";
import Header from "@/components/layout/Header/Header";
import FooterSection from "@/components/layout/Footer/FooterSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import EcommerceHero from "@/components/services/e-commerce/EcommerceHero/EcommerceHero";
import EcommerceStatementSection from "@/components/services/e-commerce/EcommerceStatementSection/EcommerceStatementSection";
import EcommerceProcessSection from "@/components/services/e-commerce/EcommerceProcessSection/EcommerceProcessSection";
import EcommerceTechnologies from "@/components/services/e-commerce/EcommerceTechnologies/EcommerceTechnologies";
import EcommerceFeaturedWork from "@/components/services/e-commerce/EcommerceFeaturedWork/EcommerceFeaturedWork";
export const metadata: Metadata = pageMetadata({
  title: "Shopify Design & Development Agency | Graphic Wolves",
  description:
    "Shopify design and development agency: custom themes, Shopify Plus builds, app integrations and conversion-focused stores by Graphic Wolves.",
  path: "/services/e-commerce",
  keywords: ["shopify plus agency","shopify development agency","ecommerce website design company","ecommerce development agency","shopify agency"],
});
export default function EcommercePage() {
	return (
		<main data-page="e-commerce">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "Service", "@id": "https://graphicwolves.com/services/e-commerce#service",
                  name: "Shopify E-Commerce Design and Development", url: "https://graphicwolves.com/services/e-commerce",
                  serviceType: "E-Commerce Design and Development",
                  description: "Shopify store setup, custom themes, app development, Shopify Plus solutions, and e-commerce integrations.",
                  provider: { "@id": "https://graphicwolves.com/#organization" } },
                { "@type": "BreadcrumbList", itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://graphicwolves.com/" },
                  { "@type": "ListItem", position: 2, name: "Services", item: "https://graphicwolves.com/services" },
                  { "@type": "ListItem", position: 3, name: "E-Commerce", item: "https://graphicwolves.com/services/e-commerce" },
                ] },
              ],
            }) }} />
            <Header />
			<EcommerceHero />
            <EcommerceStatementSection />
			<EcommerceProcessSection />
			<EcommerceTechnologies />
			<EcommerceFeaturedWork />
			<ServiceDetails content={SERVICE_CONTENT["e-commerce"]} id="e-commerce" />
			<ReviewsSection />
			<FooterSection />
		</main>
	);
}

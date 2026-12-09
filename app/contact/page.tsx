import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header/Header";
import ContactHero from "@/components/contact/ContactHero/ContactHero";
import ContactForm from "@/components/contact/ContactForm/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails/ContactDetails";
import StatsSection from "@/components/home/StatsSection/StatsSection";
import ReviewsSection from "@/components/home/ReviewsSection/ReviewsSection";
import ProudClientsSection from "@/components/home/ProudClientsSection/ProudClientsSection";
import FooterSection from "@/components/layout/Footer/FooterSection";

export const metadata: Metadata = pageMetadata({
  title: "Contact Graphic Wolves | Branding & Web Design",
  description:
    "Contact Graphic Wolves about branding, web design or a Shopify store. Call +1 (832) 452-3473, email info@graphicwolves.com or send a brief.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Header />
      <ContactHero />
      <ContactForm />
      <ContactDetails />
      <StatsSection />
      <ReviewsSection />
      <ProudClientsSection />
      <FooterSection />
    </main>
  );
}

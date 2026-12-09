import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ScheduleHero from "@/components/schedule/ScheduleHero/ScheduleHero";
import MeetingBooking from "@/components/schedule/MeetingBooking/MeetingBooking";
import Header from "@/components/layout/Header/Header";
import FooterSection from "@/components/layout/Footer/FooterSection";

export const metadata: Metadata = pageMetadata({
  title: "Schedule a Call | Graphic Wolves",
  description:
    "Book a free call with Graphic Wolves to talk through your branding, website or Shopify project and get a clear next step.",
  path: "/schedule",
});

export default function SchedulePage() {
  return (
    <main>
      <Header />
      <ScheduleHero />
      <MeetingBooking />
      <FooterSection />
    </main>
  );
}

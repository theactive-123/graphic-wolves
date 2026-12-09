import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header/Header";
import CaseStudyDetail from "@/components/case-studies/CaseStudyDetail/CaseStudyDetail";
import { caseStudies, getNextCaseStudy } from "@/components/case-studies/data";
import { getFullCaseStudy } from "@/components/case-studies/full-case-study";
import FooterSection from "@/components/layout/Footer/FooterSection";
import { pageMetadata } from "@/lib/seo";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getFullCaseStudy(slug);

  if (!study) notFound();

  const cover =
    study.heroMedia.type === "image" ? study.heroMedia.src : study.heroMedia.poster;

  return pageMetadata({
    title: study.seoTitle,
    description: study.seoDescription,
    path: `/our-work/${study.slug}`,
    type: "article",
    image: { url: cover, alt: study.heroMedia.alt },
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getFullCaseStudy(slug);

  if (!study) notFound();
  const nextStudy = getNextCaseStudy(slug);

  return (
    <main>
      <Header />
      <CaseStudyDetail study={study} nextStudy={nextStudy} servicePage={study.servicePage} />
      <FooterSection />
    </main>
  );
}

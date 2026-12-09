import { getCaseStudy, type CaseStudy } from "./data";
import { caseStudyExtensions } from "./extended-content";

export type FullCaseStudy = CaseStudy & {
  seoTitle: string;
  seoDescription: string;
  servicePage: { href: string; label: string };
};

const SERVICE_PAGES: Record<string, { href: string; label: string }> = {
  "Branding & Identity": { href: "/services/branding", label: "See our branding services" },
  "Web Development": { href: "/services/web-development", label: "See our web development services" },
  "E-commerce": { href: "/services/e-commerce", label: "See our Shopify services" },
};

/**
 * Server-only view of a case study: the base data plus SEO fields and the
 * long-form sections. Kept out of data.ts so client bundles that list
 * case studies do not carry the extra copy.
 */
export function getFullCaseStudy(slug: string): FullCaseStudy | undefined {
  const study = getCaseStudy(slug);
  if (!study) return undefined;

  const extension = caseStudyExtensions[slug];
  const servicePage = SERVICE_PAGES[study.category] ?? { href: "/services", label: "See our services" };

  if (!extension) {
    return { ...study, seoTitle: `${study.title} | Graphic Wolves`, seoDescription: study.caption, servicePage };
  }

  const resultIndex = study.sections.findIndex((section) => /result/i.test(section.title));
  const sections = [...study.sections];
  if (resultIndex === -1) {
    sections.push(...extension.sectionsBeforeResult);
  } else {
    const result = sections[resultIndex];
    sections.splice(
      resultIndex,
      1,
      ...extension.sectionsBeforeResult,
      { ...result, paragraphs: [...result.paragraphs, ...(extension.resultParagraphs ?? [])] },
    );
  }

  return {
    ...study,
    sections,
    seoTitle: extension.seoTitle,
    seoDescription: extension.seoDescription,
    servicePage,
  };
}

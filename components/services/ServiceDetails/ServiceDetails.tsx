import Link from "next/link";
import AboutFaqSection from "@/components/about/AboutFaqSection/AboutFaqSection";
import type { ServiceContent } from "@/lib/service-content";
import styles from "./ServiceDetails.module.css";

/** Long-form service copy plus an FAQ block (with FAQPage schema). */
export default function ServiceDetails({
  content,
  id,
}: {
  content: ServiceContent;
  id: string;
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <section className={styles.section} aria-labelledby={`${id}-details-heading`}>
        <div className={styles.inner}>
          <h2 id={`${id}-details-heading`} className={styles.heading}>
            {content.heading}
          </h2>
          <p className={styles.intro}>{content.intro}</p>

          <div className={styles.blocks}>
            {content.blocks.map((block) => (
              <div className={styles.block} key={block.title}>
                <h3 className={styles.blockTitle}>{block.title}</h3>
                {block.paragraphs.map((paragraph) => (
                  <p className={styles.text} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <p className={styles.cta}>
            Ready to talk about your project?{" "}
            <Link href="/contact">Send us a brief</Link> or{" "}
            <Link href="/schedule">book a call</Link>.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AboutFaqSection faqs={content.faqs} idPrefix={`${id}-faq`} />
    </>
  );
}

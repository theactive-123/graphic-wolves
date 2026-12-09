import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header/Header';
import FooterSection from '@/components/layout/Footer/FooterSection';
import BlogHero from '@/components/blog/BlogHero/BlogHero';
import BlogGrid from '@/components/blog/BlogGrid/BlogGrid';
import { getCategoryBySlug } from '@/lib/wordpress/categories';
import { getPostsByCategory } from '@/lib/wordpress/posts';
import { toCardPost } from '@/lib/wordpress/types';
import { CATEGORY_INTROS, NOINDEX_CATEGORY_SLUGS } from '@/lib/blog-categories';
import { pageMetadata } from '@/lib/seo';
import styles from './category.module.css';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) notFound();

  const intro = CATEGORY_INTROS[category.slug];

  return pageMetadata({
    title: `${category.name} Articles | Graphic Wolves Blog`,
    description:
      intro?.metaDescription ||
      category.description ||
      `Browse all articles in the ${category.name} category on Graphic Wolves Blog.`,
    path: `/blog/category/${slug}`,
    noindex: NOINDEX_CATEGORY_SLUGS.has(category.slug),
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) notFound();

  const postsResult = await getPostsByCategory(category.id, 1, 6);
  const intro = CATEGORY_INTROS[category.slug];

  return (
    <main className={styles.main}>
      <Header />
      <BlogHero categoryName={category.name} />
      <section className={styles.intro} aria-labelledby="category-intro-heading">
        <h2 id="category-intro-heading" className={styles.introHeading}>
          {intro?.heading ?? `${category.name} articles`}
        </h2>
        {intro?.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.introText}>
            {paragraph}
          </p>
        ))}
        {intro && (
          <Link href={intro.service.href} className={styles.introLink}>
            {intro.service.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </section>
      <div className={styles.gridWrap}>
        <BlogGrid
          initialPosts={postsResult.data.map(toCardPost)}
          totalPages={postsResult.totalPages}
          categoryId={category.id}
        />
      </div>
      <FooterSection />
    </main>
  );
}

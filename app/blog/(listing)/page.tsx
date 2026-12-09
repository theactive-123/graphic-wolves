import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Header from '@/components/layout/Header/Header';
import FooterSection from '@/components/layout/Footer/FooterSection';
import BlogHero from '@/components/blog/BlogHero/BlogHero';
import CategorySection from '@/components/blog/CategorySection/CategorySection';
import BlogGrid from '@/components/blog/BlogGrid/BlogGrid';
import { getPosts, getPostsByCategory } from '@/lib/wordpress/posts';
import { getCategories } from '@/lib/wordpress/categories';
import { toCardPost, type WordPressPost } from '@/lib/wordpress/types';
import styles from '../blog.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Design & Shopify Blog | Graphic Wolves',
  description:
    'Practical articles on branding, website design, Webflow and Shopify from the Graphic Wolves team, written for founders and marketing teams.',
  path: '/blog',
});

export default async function BlogPage() {
  const [postsResult, categories] = await Promise.all([
    getPosts(1, 5),
    getCategories(),
  ]);

  const activeCategories = categories.filter((c) => c.count > 0).slice(0, 4);

  const categoryPostsEntries = await Promise.all(
    activeCategories.map(async (cat) => {
      const result = await getPostsByCategory(cat.id, 1, 3);
      return [cat.id, result.data.map(toCardPost)] as [number, WordPressPost[]];
    })
  );
  const postsByCategory = Object.fromEntries(categoryPostsEntries);
  const recentPosts = postsResult.data.map(toCardPost);

  return (
    <main className={styles.main}>
      <Header />
      <BlogHero />
      {activeCategories.length > 0 && (
        <CategorySection
          categories={activeCategories}
          postsByCategory={postsByCategory}
          allRecentPosts={recentPosts}
        />
      )}
      <div className={styles.gridWrap}>
        <BlogGrid
          initialPosts={recentPosts}
          totalPages={postsResult.totalPages}
        />
      </div>
      <FooterSection />
    </main>
  );
}

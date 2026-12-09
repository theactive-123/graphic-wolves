import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header/Header';
import FooterSection from '@/components/layout/Footer/FooterSection';
import PostContent from '@/components/blog/PostContent/PostContent';
import RecommendedArticles from '@/components/blog/RecommendedArticles/RecommendedArticles';
import { getPostBySlug, getRelatedPosts, isIndexablePost } from '@/lib/wordpress/posts';
import { decodeEntities, getFeaturedImage, getPostCategories, toCardPost } from '@/lib/wordpress/types';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { BLOG_AUTHOR } from '@/lib/blog-author';
import styles from './post.module.css';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function stripHtml(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getBlogMetaDescription(post: Awaited<ReturnType<typeof getPostBySlug>>): string {
  if (!post) return 'Read the latest article from Graphic Wolves.';

  const excerpt = stripHtml(post.excerpt.rendered).slice(0, 160);
  if (excerpt) return excerpt;

  const content = stripHtml(post.content.rendered).slice(0, 160);
  return content || 'Read the latest article from Graphic Wolves.';
}

// Shorter <title>s for posts whose WordPress titles are too long (audit GWC-9).
const TITLE_OVERRIDES: Record<string, string> = {
  'add-gsap-animations-to-your-webflow-project-2025': 'Add GSAP Animations to Webflow (Step-by-Step)',
  'top-20-free-fonts-for-ui-designers-2025': '20 Free Fonts for UI Designers | Graphic Wolves',
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const image = getFeaturedImage(post);
  const title = decodeEntities(stripHtml(post.title.rendered)) || 'Graphic Wolves Blog';
  const description = decodeEntities(getBlogMetaDescription(post));

  return pageMetadata({
    title: TITLE_OVERRIDES[post.slug] ?? `${title} | Graphic Wolves Blog`,
    description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date_gmt + 'Z',
    modifiedTime: post.modified_gmt + 'Z',
    noindex: !isIndexablePost(post),
    ...(image && { image: { url: image.source_url, alt: image.alt_text || title } }),
  });
}

function blogPostingSchema(post: NonNullable<Awaited<ReturnType<typeof getPostBySlug>>>) {
  const image = getFeaturedImage(post);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const headline = decodeEntities(stripHtml(post.title.rendered));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline,
        description: decodeEntities(getBlogMetaDescription(post)),
        ...(image && { image: [image.source_url] }),
        datePublished: post.date_gmt + 'Z',
        dateModified: post.modified_gmt + 'Z',
        inLanguage: 'en-US',
        author: {
          '@type': 'Organization',
          name: BLOG_AUTHOR.name,
          url: BLOG_AUTHOR.url,
          description: BLOG_AUTHOR.bio,
          logo: absoluteUrl(BLOG_AUTHOR.avatar),
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://graphicwolves.com/#organization',
          name: 'Graphic Wolves',
          logo: { '@type': 'ImageObject', url: absoluteUrl('/images/footer/graphic-wolves-logo.svg') },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
          { '@type': 'ListItem', position: 3, name: headline, item: url },
        ],
      },
    ],
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const categories = getPostCategories(post);
  const primaryCategoryId = categories[0]?.id;

  const relatedPosts = primaryCategoryId
    ? (await getRelatedPosts(primaryCategoryId, post.id, 3)).map(toCardPost)
    : [];

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema(post)).replace(/</g, '\\u003c') }}
      />
      <Header />
      <PostContent post={post} />
      {relatedPosts.length > 0 && <RecommendedArticles posts={relatedPosts} />}
      <FooterSection />
    </main>
  );
}

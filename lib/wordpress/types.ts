export interface WordPressRenderedContent {
  rendered: string;
  protected?: boolean;
}

export interface WordPressImageSize {
  file: string;
  width: number;
  height: number;
  mime_type: string;
  source_url: string;
}

export interface WordPressImage {
  id: number;
  date: string;
  slug: string;
  type: string;
  link: string;
  title: WordPressRenderedContent;
  author: number;
  source_url: string;
  alt_text: string;
  media_type: string;
  mime_type: string;
  media_details: {
    width: number;
    height: number;
    file: string;
    sizes: {
      thumbnail?: WordPressImageSize;
      medium?: WordPressImageSize;
      medium_large?: WordPressImageSize;
      large?: WordPressImageSize;
      full?: WordPressImageSize;
      [key: string]: WordPressImageSize | undefined;
    };
  };
}

export interface WordPressAuthor {
  id: number;
  name: string;
  url: string;
  description: string;
  link: string;
  slug: string;
  avatar_urls: {
    '24'?: string;
    '48'?: string;
    '96'?: string;
    [size: string]: string | undefined;
  };
}

export interface WordPressCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
}

export interface WordPressTag {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface WordPressPost {
  yoast_head_json?: { robots?: { index?: string; follow?: string } };
  id: number;
  date: string;
  date_gmt: string;
  modified: string;
  modified_gmt: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: WordPressRenderedContent;
  content: WordPressRenderedContent;
  excerpt: WordPressRenderedContent;
  author: number;
  featured_media: number;
  comment_status: string;
  ping_status: string;
  sticky: boolean;
  categories: number[];
  tags: number[];
  _embedded?: {
    author?: WordPressAuthor[];
    'wp:featuredmedia'?: WordPressImage[];
    'wp:term'?: Array<WordPressCategory[] | WordPressTag[]>;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  page: number;
  perPage: number;
}

/* Helpers */
export function getFeaturedImage(post: WordPressPost): WordPressImage | null {
  return post._embedded?.['wp:featuredmedia']?.[0] ?? null;
}

export function getPostAuthor(post: WordPressPost): WordPressAuthor | null {
  return post._embedded?.author?.[0] ?? null;
}

export function getPostCategories(post: WordPressPost): WordPressCategory[] {
  const terms = post._embedded?.['wp:term'];
  if (!terms) return [];
  return (terms[0] as WordPressCategory[]) ?? [];
}

export function estimateReadTime(content: string): number {
  const words = content.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Ensures every non-empty <h2>/<h3> heading in a post's rendered HTML has an
 * `id` attribute so the Table of Contents can deep-link to it.
 *
 * IMPORTANT: the counter logic mirrors TableOfContents.extractHeadings() so the
 * ids generated here are exactly the ids the TOC links to. Headings that
 * already have an id are left untouched, and empty headings are skipped.
 */
export function ensureHeadingIds(html: string): string {
  const regex = /<(h[23])([^>]*)>(.*?)<\/h[23]>/gi;
  let counter = 0;
  return html.replace(regex, (full, tag, attrs, inner) => {
    const text = inner.replace(/<[^>]*>/g, '').trim();
    if (!text) return full;
    const hasId = /\bid\s*=\s*["'][^"']+["']/i.test(attrs);
    if (!hasId) {
      attrs = `${attrs} id="heading-${counter}"`;
    }
    counter++;
    return `<${tag}${attrs}>${inner}</${tag}>`;
  });
}

/**
 * A listing-card copy of a post: drops the full article HTML, Yoast head and
 * unused embedded data so listing pages don't ship every post's body.
 */
export function toCardPost(post: WordPressPost): WordPressPost {
  const image = getFeaturedImage(post);
  const terms = post._embedded?.['wp:term'];
  return {
    id: post.id,
    date: post.date,
    date_gmt: post.date_gmt,
    modified: post.modified,
    modified_gmt: post.modified_gmt,
    slug: post.slug,
    status: post.status,
    type: post.type,
    link: post.link,
    title: post.title,
    content: { rendered: '', protected: post.content.protected },
    excerpt: { rendered: post.excerpt.rendered.replace(/<[^>]*>/g, '').slice(0, 300) },
    author: post.author,
    featured_media: post.featured_media,
    comment_status: post.comment_status,
    ping_status: post.ping_status,
    sticky: post.sticky,
    categories: post.categories,
    tags: post.tags,
    _embedded: {
      ...(image && {
        'wp:featuredmedia': [
          {
            id: image.id,
            source_url: image.source_url,
            alt_text: image.alt_text,
            media_details: { width: image.media_details?.width, height: image.media_details?.height },
          } as WordPressImage,
        ],
      }),
      ...(terms && {
        'wp:term': [
          ((terms[0] ?? []) as WordPressCategory[]).map(({ id, name, slug, count }) => ({ id, name, slug, count })) as WordPressCategory[],
        ],
      }),
    },
  };
}

/**
 * Make post headings start at h2 (the page already has the h1) and never skip
 * a level. Changed headings keep their original look via data-visual-level.
 */
export function normalizeHeadingLevels(html: string): string {
  const headingRe = /<h([1-6])(\b[^>]*)>([\s\S]*?)<\/h\1>/gi;
  const levels = Array.from(html.matchAll(headingRe), (m) => Number(m[1]));
  if (levels.length === 0) return html;

  const offset = Math.min(...levels) - 2;
  let previous = 1;
  return html.replace(headingRe, (full, levelText: string, attrs: string, inner: string) => {
    const original = Number(levelText);
    const level = Math.max(2, Math.min(original - offset, previous + 1));
    previous = level;
    if (level === original) return full;
    const cleanAttrs = attrs.replace(/\sdata-visual-level=["'][^"']*["']/i, '');
    return `<h${level}${cleanAttrs} data-visual-level="${original}">${inner}</h${level}>`;
  });
}

/** Lazy-load images inside article HTML (the featured image above it stays eager). */
export function lazyLoadContentImages(html: string): string {
  return html.replace(/<img\b(?![^>]*\bloading=)/gi, '<img loading="lazy" decoding="async"');
}

/** Decode the HTML entities WordPress puts in titles and excerpts. */
export function decodeEntities(value: string): string {
  return value
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/&#8216;|&lsquo;/g, '‘')
    .replace(/&#8220;|&ldquo;/g, '“')
    .replace(/&#8221;|&rdquo;/g, '”')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8230;|&hellip;/g, '…')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#0?38;|&amp;/g, '&')
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)));
}

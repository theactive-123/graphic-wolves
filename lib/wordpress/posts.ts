import { wpFetch } from './api';
import type { WordPressPost, PaginatedResponse } from './types';

export async function getPosts(
  page = 1,
  perPage = 10
): Promise<PaginatedResponse<WordPressPost>> {
  const { data, headers } = await wpFetch<WordPressPost[]>('/posts', {
    params: { page, per_page: perPage, status: "publish", _embed: true },
  });
  return {
    data,
    total: parseInt(headers.get('X-WP-Total') ?? '0', 10),
    totalPages: parseInt(headers.get('X-WP-TotalPages') ?? '0', 10),
    page,
    perPage,
  };
}

export async function getPostBySlug(
  slug: string
): Promise<WordPressPost | null> {
  const { data } = await wpFetch<WordPressPost[]>('/posts', {
    params: { slug, _embed: true },
  });
  return data[0] ?? null;
}

export async function getPostsByCategory(
  categoryId: number,
  page = 1,
  perPage = 10
): Promise<PaginatedResponse<WordPressPost>> {
  const { data, headers } = await wpFetch<WordPressPost[]>('/posts', {
    params: { categories: categoryId, page, per_page: perPage, _embed: true },
  });
  return {
    data,
    total: parseInt(headers.get('X-WP-Total') ?? '0', 10),
    totalPages: parseInt(headers.get('X-WP-TotalPages') ?? '0', 10),
    page,
    perPage,
  };
}

export async function getRelatedPosts(
  categoryId: number,
  currentPostId: number,
  perPage = 3
): Promise<WordPressPost[]> {
  const { data } = await wpFetch<WordPressPost[]>('/posts', {
    params: {
      categories: categoryId,
      exclude: currentPostId,
      per_page: perPage,
      _embed: true,
    },
  });
  return data;
}

/** Enumerate every published post, including sites with more than 100 posts. */
export async function getAllPublishedPosts(): Promise<WordPressPost[]> {
  const first = await getPosts(1, 100);
  const posts = [...first.data];
  for (let page = 2; page <= first.totalPages; page++) {
    posts.push(...(await getPosts(page, 100)).data);
  }
  return posts;
}

/**
 * Whether graphicwolves.com/blog/<slug> should be indexed.
 *
 * Deliberately ignores Yoast's robots value: the WordPress backend
 * (blogs.graphicwolves.com) is set to noindex site-wide so Google doesn't index
 * the backend copy, and Yoast then reports every post as noindex. Copying that
 * here would noindex the real blog. Unpublish or password-protect a post in
 * WordPress to keep it out of search.
 */
export function isIndexablePost(post: WordPressPost): boolean {
  return post.status === 'publish' && !post.content.protected;
}

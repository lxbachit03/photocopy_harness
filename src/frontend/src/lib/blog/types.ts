import type { Block } from "../catalog/types";

/**
 * Mirrors the `posts` table in docs/product/blog.md so the seed-backed layer
 * can be swapped for Supabase (E03+) without touching pages. Post bodies use
 * the shared block builder (decision 0009).
 */
export interface Post {
  id: string;
  slugVi: string;
  slugEn?: string;
  titleVi: string;
  titleEn?: string;
  /** Category slug; see postCategories in seed. */
  category: string;
  /** Empty string renders the striped placeholder until real covers exist. */
  coverImageUrl: string;
  contentVi: Block[];
  contentEn?: Block[];
  metaTitleVi?: string;
  metaTitleEn?: string;
  metaDescriptionVi: string;
  metaDescriptionEn?: string;
  /** ISO date; undefined = unpublished, invisible everywhere public. */
  publishedAt?: string;
}

export interface PostCategory {
  slug: string;
  labelVi: string;
  labelEn?: string;
}

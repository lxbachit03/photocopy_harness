import type { Locale } from "../i18n";
import { localized } from "../i18n";
import type { Block } from "../catalog/types";
import { postCategories, posts } from "./seed";
import type { Post, PostCategory } from "./types";

/**
 * Data-access layer for the public blog. Async like the catalog layer so the
 * Supabase swap (E03+) stays bounded. Visibility rule from
 * docs/product/blog.md: `published_at IS NULL` → invisible everywhere.
 */

function isPublished(post: Post): boolean {
  return Boolean(post.publishedAt);
}

export async function getPostCategories(): Promise<PostCategory[]> {
  return postCategories;
}

export async function getPosts(filter: { cat?: string } = {}): Promise<Post[]> {
  let result = posts.filter(isPublished);
  if (filter.cat) {
    result = result.filter((p) => p.category === filter.cat);
  }
  return result.sort((a, b) => b.publishedAt!.localeCompare(a.publishedAt!));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts
    .filter(isPublished)
    .find((p) => p.slugVi === slug || p.slugEn === slug);
}

export function postTitle(post: Post, locale: Locale): string {
  return localized(post.titleVi, post.titleEn, locale);
}

export function postCategoryOf(post: Post): PostCategory {
  const category = postCategories.find((c) => c.slug === post.category);
  if (!category) throw new Error(`Unknown category for post ${post.id}`);
  return category;
}

/** Reading time from the block body, ~200 words/minute, at least 1. */
export function readMinutes(blocks: Block[]): number {
  const words = blocks
    .flatMap((block) => {
      switch (block.type) {
        case "heading":
        case "paragraph":
        case "quote":
          return [block.text];
        case "imageText":
          return [block.text];
        case "compare":
          return [block.leftText, block.rightText];
        default:
          return [];
      }
    })
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** dd/mm/yyyy per mockup 2f/2g, for both locales. */
export function formatPostDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(`${iso}T00:00:00`));
}

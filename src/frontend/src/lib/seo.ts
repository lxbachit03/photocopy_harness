import type { Metadata, MetadataRoute } from "next";
import { getPosts } from "./blog/queries";
import { getProducts, productName } from "./catalog/queries";
import type { Product } from "./catalog/types";
import { localized, type Locale } from "./i18n";

/**
 * Technical SEO per docs/product/i18n-seo.md: hreflang VI/EN pairs on every
 * public page, sitemap/robots, Open Graph, and Product JSON-LD. x-default
 * points at VI because the root redirects to /vi.
 */

/** Placeholder origin until the production domain is wired at deploy time. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteName = "Photocopy Hoàng Dung";

/**
 * A public page's locale-agnostic path ("/san-pham"), or an explicit VI/EN
 * pair when the slugs differ per language (blog posts).
 */
export type PagePath = string | { vi: string; en: string };

function localePaths(path: PagePath): { vi: string; en: string } {
  if (typeof path === "string") return { vi: `/vi${path}`, en: `/en${path}` };
  return { vi: `/vi${path.vi}`, en: `/en${path.en}` };
}

/** Post paths differ per locale; EN falls back to the VI slug. */
export function postPagePath(post: {
  slugVi: string;
  slugEn?: string;
}): PagePath {
  return {
    vi: `/blog/${post.slugVi}`,
    en: `/blog/${post.slugEn ?? post.slugVi}`,
  };
}

/** `alternates` metadata: canonical for the current locale + hreflang pair. */
export function pageAlternates(
  locale: Locale,
  path: PagePath,
): Metadata["alternates"] {
  const paths = localePaths(path);
  return {
    canonical: paths[locale],
    languages: { vi: paths.vi, en: paths.en, "x-default": paths.vi },
  };
}

/** `openGraph` metadata; relative URLs resolve via metadataBase. */
export function pageOpenGraph(
  locale: Locale,
  path: PagePath,
  title: string,
  description: string,
  options: { type?: "website" | "article"; images?: string[] } = {},
): Metadata["openGraph"] {
  const images = options.images?.filter(Boolean) ?? [];
  return {
    title,
    description,
    url: localePaths(path)[locale],
    siteName,
    locale: locale === "vi" ? "vi_VN" : "en_US",
    type: options.type ?? "website",
    ...(images.length > 0 ? { images } : {}),
  };
}

/** Site-wide title/description, used by the root layout and the homepage. */
export const siteMetaByLocale: Record<
  Locale,
  { title: string; description: string }
> = {
  vi: {
    title: "Photocopy Hoàng Dung — In ấn chuyên nghiệp từ 2006",
    description:
      "Danh thiếp, catalogue, tờ rơi, hộp giấy, túi giấy, tem nhãn. Xưởng in gia đình 20 năm kinh nghiệm.",
  },
  en: {
    title: "Photocopy Hoang Dung — Professional printing since 2006",
    description:
      "Business cards, catalogues, flyers, paper boxes, paper bags, labels. A family print shop with 20 years of experience.",
  },
};

const staticPagePaths: PagePath[] = [
  "",
  "/san-pham",
  "/blog",
  "/gioi-thieu",
  "/doi-tac",
];

/**
 * Sitemap entries for every public URL. VI is the canonical `url`; the EN
 * variant rides along as an hreflang alternate (both crawlable). Only
 * published, non-deleted content appears — the data layer enforces that.
 */
export async function buildSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([getProducts(), getPosts()]);

  const pages: { path: PagePath; lastModified?: string }[] = [
    ...staticPagePaths.map((path) => ({ path })),
    ...products.map((product) => ({ path: `/san-pham/${product.slug}` })),
    ...posts.map((post) => ({
      path: postPagePath(post),
      lastModified: post.publishedAt,
    })),
  ];

  return pages.map(({ path, lastModified }) => {
    const paths = localePaths(path);
    return {
      url: `${siteUrl}${paths.vi}`,
      ...(lastModified ? { lastModified } : {}),
      alternates: {
        languages: {
          vi: `${siteUrl}${paths.vi}`,
          en: `${siteUrl}${paths.en}`,
          "x-default": `${siteUrl}${paths.vi}`,
        },
      },
    };
  });
}

/** schema.org Product for the detail page (docs/product/i18n-seo.md). */
export function productJsonLd(
  product: Product,
  locale: Locale,
): Record<string, unknown> {
  const images = [...product.images]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((image) => image.url)
    .filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName(product, locale),
    description: localized(
      product.shortDescriptionVi,
      product.shortDescriptionEn,
      locale,
    ),
    url: `${siteUrl}/${locale}/san-pham/${product.slug}`,
    ...(images.length > 0 ? { image: images } : {}),
  };
}

/** JSON-LD-safe serialization: escape `<` against script-tag injection. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

import { describe, expect, it } from "vitest";
import { posts } from "./blog/seed";
import { products } from "./catalog/seed";
import {
  buildSitemapEntries,
  pageAlternates,
  pageOpenGraph,
  postPagePath,
  productJsonLd,
  serializeJsonLd,
  siteUrl,
} from "./seo";

describe("pageAlternates", () => {
  it("sets canonical to the current locale and pairs both languages", () => {
    const alternates = pageAlternates("en", "/san-pham");
    expect(alternates!.canonical).toBe("/en/san-pham");
    expect(alternates!.languages).toEqual({
      vi: "/vi/san-pham",
      en: "/en/san-pham",
      "x-default": "/vi/san-pham",
    });
  });

  it("supports per-locale paths for blog slug pairs", () => {
    const path = postPagePath({ slugVi: "bai-viet", slugEn: "the-post" });
    const alternates = pageAlternates("vi", path);
    expect(alternates!.canonical).toBe("/vi/blog/bai-viet");
    expect(alternates!.languages).toMatchObject({
      en: "/en/blog/the-post",
      "x-default": "/vi/blog/bai-viet",
    });
  });

  it("falls back to the VI slug when a post has no EN slug", () => {
    expect(postPagePath({ slugVi: "bai-viet" })).toEqual({
      vi: "/blog/bai-viet",
      en: "/blog/bai-viet",
    });
  });
});

describe("pageOpenGraph", () => {
  it("emits per-locale url, siteName, and og locale", () => {
    const og = pageOpenGraph("vi", "/blog", "Tiêu đề", "Mô tả");
    expect(og).toMatchObject({
      title: "Tiêu đề",
      description: "Mô tả",
      url: "/vi/blog",
      siteName: "Photocopy Hoàng Dung",
      locale: "vi_VN",
      type: "website",
    });
    expect(pageOpenGraph("en", "/blog", "t", "d")).toMatchObject({
      url: "/en/blog",
      locale: "en_US",
    });
  });

  it("omits empty image urls (seed placeholders)", () => {
    const og = pageOpenGraph("vi", "", "t", "d", { images: ["", ""] });
    expect(og).not.toHaveProperty("images");
  });
});

describe("buildSitemapEntries", () => {
  it("lists static pages, published products, and published posts", async () => {
    const entries = await buildSitemapEntries();
    const urls = entries.map((e) => e.url);
    expect(urls).toContain(`${siteUrl}/vi`);
    expect(urls).toContain(`${siteUrl}/vi/san-pham`);
    expect(urls).toContain(`${siteUrl}/vi/blog`);
    expect(urls).toContain(`${siteUrl}/vi/gioi-thieu`);
    expect(urls).toContain(`${siteUrl}/vi/doi-tac`);

    const published = products.filter(
      (p) => p.status === "published" && !p.deletedAt,
    );
    for (const product of published) {
      expect(urls).toContain(`${siteUrl}/vi/san-pham/${product.slug}`);
    }
    for (const post of posts.filter((p) => p.publishedAt)) {
      expect(urls).toContain(`${siteUrl}/vi/blog/${post.slugVi}`);
    }
  });

  it("excludes draft products and unpublished posts", async () => {
    const entries = await buildSitemapEntries();
    const urls = entries.map((e) => e.url).join("\n");
    for (const product of products.filter((p) => p.status === "draft")) {
      expect(urls).not.toContain(product.slug);
    }
    for (const post of posts.filter((p) => !p.publishedAt)) {
      expect(urls).not.toContain(post.slugVi);
    }
  });

  it("attaches absolute hreflang alternates to every entry", async () => {
    const entries = await buildSitemapEntries();
    for (const entry of entries) {
      const languages = entry.alternates?.languages as Record<string, string>;
      expect(languages.vi).toBe(entry.url);
      expect(languages.en.startsWith(`${siteUrl}/en`)).toBe(true);
      expect(languages["x-default"]).toBe(entry.url);
    }
  });

  it("carries publishedAt as lastModified for posts", async () => {
    const entries = await buildSitemapEntries();
    const post = posts.find((p) => p.publishedAt)!;
    const entry = entries.find(
      (e) => e.url === `${siteUrl}/vi/blog/${post.slugVi}`,
    );
    expect(entry?.lastModified).toBe(post.publishedAt);
  });
});

describe("productJsonLd", () => {
  const product = products.find(
    (p) => p.status === "published" && !p.deletedAt,
  )!;

  it("maps schema.org Product fields per locale", () => {
    const jsonLd = productJsonLd(product, "vi");
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("Product");
    expect(jsonLd.name).toBe(product.nameVi);
    expect(jsonLd.description).toBe(product.shortDescriptionVi);
    expect(jsonLd.url).toBe(`${siteUrl}/vi/san-pham/${product.slug}`);
  });

  it("falls back to VI text on EN when a translation is missing", () => {
    const jsonLd = productJsonLd(
      { ...product, nameEn: undefined, shortDescriptionEn: undefined },
      "en",
    );
    expect(jsonLd.name).toBe(product.nameVi);
    expect(jsonLd.description).toBe(product.shortDescriptionVi);
  });

  it("omits image while seed urls are empty placeholders", () => {
    const jsonLd = productJsonLd(product, "vi");
    expect(jsonLd).not.toHaveProperty("image");
    const withImage = productJsonLd(
      {
        ...product,
        images: [
          { id: "i1", url: "https://cdn.example/a.jpg", altVi: "a", sortOrder: 0 },
        ],
      },
      "vi",
    );
    expect(withImage.image).toEqual(["https://cdn.example/a.jpg"]);
  });
});

describe("serializeJsonLd", () => {
  it("escapes < to block script-tag injection", () => {
    expect(serializeJsonLd({ name: "</script><script>" })).not.toContain("<");
  });
});

import { describe, expect, it } from "vitest";
import {
  foldDiacritics,
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
  matchesQuery,
} from "./queries";
import { products } from "./seed";

describe("visibility filter", () => {
  it("excludes draft products from listings", async () => {
    const visible = await getProducts();
    expect(visible.some((p) => p.status === "draft")).toBe(false);
    expect(visible.length).toBeGreaterThan(0);
  });

  it("does not resolve draft products by slug", async () => {
    const draft = products.find((p) => p.status === "draft")!;
    expect(await getProductBySlug(draft.slug)).toBeUndefined();
  });
});

describe("type filter", () => {
  it("filters by product type slug", async () => {
    const result = await getProducts({ cat: "catalogue" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.typeId === "pt-catalogue")).toBe(true);
  });

  it("returns empty for an unknown type", async () => {
    expect(await getProducts({ cat: "khong-ton-tai" })).toEqual([]);
  });
});

describe("search", () => {
  it("folds Vietnamese diacritics", () => {
    expect(foldDiacritics("Danh thiếp ÉP KIM đẹp")).toBe("danh thiep ep kim dep");
  });

  it("matches without diacritics in the query", async () => {
    const result = await getProducts({ q: "danh thiep" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.nameVi.includes("Danh thiếp"))).toBe(true);
  });

  it("matches the English name too", () => {
    const product = products.find((p) => p.id === "p-danh-thiep-ep-kim")!;
    expect(matchesQuery(product, "foil")).toBe(true);
    expect(matchesQuery(product, "tui giay")).toBe(false);
  });

  it("combines search with type filter", async () => {
    const result = await getProducts({ cat: "danh-thiep", q: "ep kim" });
    expect(result.map((p) => p.slug)).toEqual(["danh-thiep-ep-kim"]);
  });
});

describe("featured products", () => {
  it("returns only featured, published products up to the limit", async () => {
    const result = await getFeaturedProducts(3);
    expect(result.length).toBeGreaterThan(0);
    expect(result.length).toBeLessThanOrEqual(3);
    expect(result.every((p) => p.featured && p.status === "published")).toBe(true);
  });
});

describe("related products", () => {
  it("returns same-type published products, excluding the current one", async () => {
    const current = products.find((p) => p.id === "p-catalogue-a4")!;
    const related = await getRelatedProducts(current);
    expect(related.every((p) => p.typeId === current.typeId)).toBe(true);
    expect(related.some((p) => p.id === current.id)).toBe(false);
    expect(related.some((p) => p.status === "draft")).toBe(false);
  });
});

import type { Locale } from "../i18n";
import { localized } from "../i18n";
import { products, productTypes } from "./seed";
import type { Product, ProductType } from "./types";

/**
 * Data-access layer for the public catalog. Async so the seed-backed
 * implementation can be swapped for Supabase (E03+) without touching pages.
 * Visibility rule from docs/product/catalog.md: published and not deleted.
 */

function isPubliclyVisible(product: Product): boolean {
  return product.status === "published" && !product.deletedAt;
}

/** Diacritic-insensitive matching so "danh thiep" finds "Danh thiếp". */
export function foldDiacritics(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replaceAll("đ", "d")
    .replaceAll("Đ", "D")
    .toLowerCase();
}

export function matchesQuery(product: Product, query: string): boolean {
  const needle = foldDiacritics(query.trim());
  if (!needle) return true;
  const haystacks = [product.nameVi, product.nameEn ?? ""];
  return haystacks.some((h) => foldDiacritics(h).includes(needle));
}

export async function getProductTypes(): Promise<ProductType[]> {
  return productTypes;
}

export async function getProductTypeBySlug(
  slug: string,
): Promise<ProductType | undefined> {
  return productTypes.find((t) => t.slug === slug);
}

export interface ProductFilter {
  /** Product-type slug from the `cat` query param. */
  cat?: string;
  /** Search text from the `q` query param. */
  q?: string;
}

export async function getProducts(filter: ProductFilter = {}): Promise<Product[]> {
  let result = products.filter(isPubliclyVisible);
  if (filter.cat) {
    const type = productTypes.find((t) => t.slug === filter.cat);
    result = type ? result.filter((p) => p.typeId === type.id) : [];
  }
  if (filter.q) {
    result = result.filter((p) => matchesQuery(p, filter.q!));
  }
  return result;
}

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
  return products
    .filter(isPubliclyVisible)
    .filter((p) => p.featured)
    .slice(0, limit);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.filter(isPubliclyVisible).find((p) => p.slug === slug);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  return products
    .filter(isPubliclyVisible)
    .filter((p) => p.typeId === product.typeId && p.id !== product.id)
    .slice(0, limit);
}

export function productTypeOf(product: Product): ProductType {
  const type = productTypes.find((t) => t.id === product.typeId);
  if (!type) throw new Error(`Unknown product type for product ${product.id}`);
  return type;
}

export function productName(product: Product, locale: Locale): string {
  return localized(product.nameVi, product.nameEn, locale);
}

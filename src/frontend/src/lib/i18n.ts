export const locales = ["vi", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "vi";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Bilingual field access with the product rule from docs/product/i18n-seo.md:
 * English falls back to Vietnamese while a translation is missing.
 */
export function localized(
  vi: string,
  en: string | null | undefined,
  locale: Locale,
): string {
  if (locale === "en" && en) return en;
  return vi;
}

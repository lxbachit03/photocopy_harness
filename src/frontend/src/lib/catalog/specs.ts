import type { Locale } from "../i18n";
import { localized } from "../i18n";
import type { Product, ProductType } from "./types";

/**
 * Spec-table rows come from the type's `spec_schema` joined with the
 * product's `specs` values (decision 0010): the table is rendered from the
 * schema, never hardcoded, so new product types stay data-only.
 */

export interface SpecRow {
  key: string;
  label: string;
  value: string;
}

export function specRows(
  type: ProductType,
  product: Product,
  locale: Locale,
): SpecRow[] {
  return type.specSchema
    .map((field) => ({
      key: field.key,
      label: localized(field.labelVi, field.labelEn, locale),
      value: product.specs[field.key] ?? "",
    }))
    .filter((row) => row.value !== "");
}

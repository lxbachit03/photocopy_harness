/**
 * Mirrors the `partners` table in docs/product/partners-and-about.md so the
 * seed-backed layer can be swapped for Supabase (E03+) without touching pages.
 */
export interface Partner {
  id: string;
  name: string;
  /** Sample SVG under /public/partners until admins upload real logos to R2. */
  logoUrl: string;
  descriptionVi: string;
  descriptionEn?: string;
  sortOrder: number;
}

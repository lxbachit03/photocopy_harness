/**
 * Types mirror the product contract in docs/product/catalog.md and
 * docs/product/page-builder.md. The Supabase schema (E03) must stay
 * field-compatible with these shapes so the data layer swap is bounded.
 */

export type SpecFieldKind = "text" | "number" | "select";

export interface SpecField {
  key: string;
  labelVi: string;
  labelEn?: string;
  kind: SpecFieldKind;
  options?: string[];
}

export interface ProductType {
  id: string;
  slug: string;
  nameVi: string;
  nameEn?: string;
  specSchema: SpecField[];
}

export type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string }
  | {
      type: "imageText";
      src: string;
      alt: string;
      text: string;
      imageSide: "left" | "right";
    }
  | { type: "quote"; text: string; source?: string }
  | {
      type: "compare";
      leftTitle: string;
      leftText: string;
      rightTitle: string;
      rightText: string;
    };

export interface ProductImage {
  id: string;
  /** Empty string renders the striped placeholder until real R2 images exist. */
  url: string;
  altVi: string;
  altEn?: string;
  sortOrder: number;
}

export type ProductStatus = "draft" | "published";

export interface Product {
  id: string;
  typeId: string;
  slug: string;
  nameVi: string;
  nameEn?: string;
  shortDescriptionVi: string;
  shortDescriptionEn?: string;
  /** Listing-card meta line, e.g. "350gsm · từ 2 hộp" (copy per mockup). */
  cardMetaVi: string;
  cardMetaEn?: string;
  specs: Record<string, string>;
  blocksVi: Block[];
  blocksEn?: Block[];
  featured: boolean;
  status: ProductStatus;
  deletedAt?: string;
  images: ProductImage[];
}

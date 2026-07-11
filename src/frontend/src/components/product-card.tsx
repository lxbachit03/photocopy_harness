import Image from "next/image";
import Link from "next/link";
import { localized, type Locale } from "../lib/i18n";
import { productName, productTypeOf } from "../lib/catalog/queries";
import type { Product } from "../lib/catalog/types";
import { localePath } from "../lib/site";
import { StripedPlaceholder } from "./striped-placeholder";

export function ProductCard({
  product,
  locale,
  showCategory = true,
  showMeta = true,
}: {
  product: Product;
  locale: Locale;
  showCategory?: boolean;
  /** Homepage featured cards (mockup 2d) omit the meta line. */
  showMeta?: boolean;
}) {
  const type = productTypeOf(product);
  const cover = [...product.images]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .find((image) => image.url);
  return (
    <Link
      href={localePath(locale, `/san-pham/${product.slug}`)}
      className="group block"
    >
      <div className="overflow-hidden rounded-[2px]">
        {cover ? (
          <div className="relative h-[120px] transition-transform duration-200 ease-out group-hover:scale-[1.02] md:h-[190px]">
            <Image
              src={cover.url}
              alt={localized(cover.altVi, cover.altEn, locale)}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <StripedPlaceholder className="h-[120px] transition-transform duration-200 ease-out group-hover:scale-[1.02] md:h-[190px]" />
        )}
      </div>
      {showCategory && (
        <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
          {localized(type.nameVi, type.nameEn, locale)}
        </p>
      )}
      <p className="mt-1 font-serif text-[13.5px] font-semibold leading-[1.35] text-ink md:text-[15.5px]">
        {productName(product, locale)}
      </p>
      {showMeta && (
        <p className="mt-[3px] text-[11px] text-faint md:text-xs">
          {localized(product.cardMetaVi, product.cardMetaEn, locale)}
        </p>
      )}
    </Link>
  );
}

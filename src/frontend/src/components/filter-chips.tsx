import Link from "next/link";
import { localized, type Locale } from "../lib/i18n";
import type { ProductType } from "../lib/catalog/types";
import { localePath } from "../lib/site";

function chipHref(locale: Locale, cat: string | undefined, q: string | undefined) {
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  if (q) params.set("q", q);
  const qs = params.toString();
  return `${localePath(locale, "/san-pham")}${qs ? `?${qs}` : ""}`;
}

/** Single-select product-type filter chips; horizontal scroll on mobile. */
export function FilterChips({
  types,
  locale,
  activeCat,
  q,
}: {
  types: ProductType[];
  locale: Locale;
  activeCat?: string;
  q?: string;
}) {
  const base =
    "inline-flex h-[38px] flex-none items-center rounded-full px-3.5 text-xs md:px-4 md:text-[12.5px]";
  const active = `${base} bg-navy font-semibold text-white`;
  const idle = `${base} border border-line bg-white text-body hover:border-navy`;

  return (
    <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
      <Link href={chipHref(locale, undefined, q)} className={activeCat ? idle : active}>
        {localized("Tất cả", "All", locale)}
      </Link>
      {types.map((type) => (
        <Link
          key={type.slug}
          href={chipHref(locale, type.slug, q)}
          className={activeCat === type.slug ? active : idle}
        >
          {localized(type.nameVi, type.nameEn, locale)}
        </Link>
      ))}
    </div>
  );
}

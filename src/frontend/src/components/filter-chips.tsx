import Link from "next/link";
import { localized, type Locale } from "../lib/i18n";
import { localePath } from "../lib/site";

export interface ChipItem {
  slug: string;
  labelVi: string;
  labelEn?: string;
}

function chipHref(
  locale: Locale,
  basePath: string,
  cat: string | undefined,
  q: string | undefined,
) {
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  if (q) params.set("q", q);
  const qs = params.toString();
  return `${localePath(locale, basePath)}${qs ? `?${qs}` : ""}`;
}

/**
 * Single-select filter chips over the `?cat=` query param; horizontal
 * scroll on mobile. Shared by the product listing and the blog list.
 */
export function FilterChips({
  items,
  basePath,
  locale,
  activeCat,
  q,
}: {
  items: ChipItem[];
  /** Locale-less path the chips link to, e.g. "/san-pham" or "/blog". */
  basePath: string;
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
      <Link
        href={chipHref(locale, basePath, undefined, q)}
        className={activeCat ? idle : active}
      >
        {localized("Tất cả", "All", locale)}
      </Link>
      {items.map((item) => (
        <Link
          key={item.slug}
          href={chipHref(locale, basePath, item.slug, q)}
          className={activeCat === item.slug ? active : idle}
        >
          {localized(item.labelVi, item.labelEn, locale)}
        </Link>
      ))}
    </div>
  );
}

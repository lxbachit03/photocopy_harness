import type { Metadata } from "next";
import { Suspense } from "react";
import { FilterChips } from "../../../../components/filter-chips";
import { ProductCard } from "../../../../components/product-card";
import { SearchInput } from "../../../../components/search-input";
import { ZaloButton } from "../../../../components/zalo-button";
import { getProducts, getProductTypes } from "../../../../lib/catalog/queries";
import { isLocale, localized, type Locale } from "../../../../lib/i18n";
import { pageAlternates, pageOpenGraph } from "../../../../lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; cat?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const title = localized(
    "Sản phẩm in ấn — Photocopy Hoàng Dung",
    "Printed products — Photocopy Hoang Dung",
    locale,
  );
  const description = localized(
    "Danh thiếp, catalogue, tờ rơi, hộp giấy, túi giấy, tem nhãn — in offset và in nhanh, báo giá qua Zalo.",
    "Business cards, catalogues, flyers, paper boxes, paper bags, labels — offset and quick printing, quotes via Zalo.",
    locale,
  );
  return {
    title,
    description,
    alternates: pageAlternates(locale, "/san-pham"),
    openGraph: pageOpenGraph(locale, "/san-pham", title, description),
  };
}

function EmptyState({ locale }: { locale: Locale }) {
  return (
    <div className="col-span-full py-14 text-center">
      <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-[#F1EFEA] text-[22px] text-faint">
        ⌕
      </div>
      <p className="mb-1 font-serif text-base font-semibold text-ink">
        {localized("Không tìm thấy sản phẩm", "No products found", locale)}
      </p>
      <p className="mx-auto mb-4 max-w-xs text-[12.5px] leading-[1.6] text-muted">
        {localized(
          "Thử từ khóa khác, hoặc nhắn Zalo — chúng tôi in được nhiều hơn những gì có trên web.",
          "Try another keyword, or message us on Zalo — we print more than what is on the site.",
          locale,
        )}
      </p>
      <ZaloButton size="sm" label={localized("Hỏi qua Zalo", "Ask on Zalo", locale)} />
    </div>
  );
}

export default async function ProductListingPage({ params, searchParams }: PageProps) {
  const [{ locale: raw }, { q, cat }] = await Promise.all([params, searchParams]);
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const [types, items] = await Promise.all([
    getProductTypes(),
    getProducts({ q, cat }),
  ]);

  return (
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-6 md:px-9">
      <div className="flex flex-col gap-3.5 pt-2 md:flex-row md:items-end md:justify-between md:gap-6 md:pt-10">
        <div>
          <p className="mb-1.5 hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:block">
            {localized("Sản phẩm", "Products", locale)}
          </p>
          <h1 className="font-serif text-2xl font-semibold text-ink md:text-[32px]">
            {localized("Tất cả ấn phẩm", "All printed products", locale)}{" "}
            <span className="hidden font-sans text-sm font-medium text-faint md:inline">
              ·{" "}
              {localized(`${items.length} sản phẩm`, `${items.length} products`, locale)}
            </span>
          </h1>
          <p className="mt-1 text-xs text-faint md:hidden">
            {localized(`${items.length} sản phẩm`, `${items.length} products`, locale)}
          </p>
        </div>
        <Suspense>
          <SearchInput placeholder={localized("Tìm ấn phẩm…", "Search products…", locale)} />
        </Suspense>
      </div>

      <div className="pt-3 md:pt-5">
        <FilterChips
          items={types.map((t) => ({ slug: t.slug, labelVi: t.nameVi, labelEn: t.nameEn }))}
          basePath="/san-pham"
          locale={locale}
          activeCat={cat}
          q={q}
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5 pt-[18px] md:grid-cols-4 md:gap-6 md:pt-7">
        {items.length === 0 ? (
          <EmptyState locale={locale} />
        ) : (
          items.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))
        )}
      </div>
    </main>
  );
}

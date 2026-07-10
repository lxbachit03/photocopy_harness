import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer } from "../../../../components/block-renderer";
import { DetailCtaInline, DetailCtaSticky } from "../../../../components/detail-cta";
import { ProductCard } from "../../../../components/product-card";
import { ProductGallery } from "../../../../components/product-gallery";
import { SpecTable } from "../../../../components/spec-table";
import {
  getProductBySlug,
  getRelatedProducts,
  productName,
  productTypeOf,
} from "../../../../lib/catalog/queries";
import { specRows } from "../../../../lib/catalog/specs";
import { isLocale, localized, type Locale } from "../../../../lib/i18n";
import {
  pageAlternates,
  pageOpenGraph,
  productJsonLd,
  serializeJsonLd,
} from "../../../../lib/seo";
import { localePath } from "../../../../lib/site";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const path = `/san-pham/${product.slug}`;
  const title = `${productName(product, locale)} — Photocopy Hoàng Dung`;
  const description = localized(
    product.shortDescriptionVi,
    product.shortDescriptionEn,
    locale,
  );
  const images = [...product.images]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((image) => image.url);
  return {
    title,
    description,
    alternates: pageAlternates(locale, path),
    openGraph: pageOpenGraph(locale, path, title, description, { images }),
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const type = productTypeOf(product);
  const related = await getRelatedProducts(product);
  const rows = specRows(type, product, locale);
  const blocks =
    locale === "en" && product.blocksEn ? product.blocksEn : product.blocksVi;
  const images = [...product.images]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((image) => ({
      id: image.id,
      url: image.url,
      alt: localized(image.altVi, image.altEn, locale),
    }));
  const name = productName(product, locale);
  const typeName = localized(type.nameVi, type.nameEn, locale);

  return (
    <main className="flex-1 pb-[88px] md:pb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(productJsonLd(product, locale)),
        }}
      />
      <div className="mx-auto w-full max-w-[1200px] md:px-9">
        {/* Breadcrumb (desktop only; mobile mockup 1b goes straight to the gallery) */}
        <nav className="hidden pt-[18px] text-[12.5px] text-faint md:block">
          <Link href={localePath(locale)} className="hover:text-zalo">
            {localized("Trang chủ", "Home", locale)}
          </Link>{" "}
          /{" "}
          <Link
            href={`${localePath(locale, "/san-pham")}?cat=${type.slug}`}
            className="hover:text-zalo"
          >
            {typeName}
          </Link>{" "}
          / <span className="font-medium text-ink">{name}</span>
        </nav>

        <div className="grid gap-0 md:grid-cols-[1.1fr_1fr] md:gap-11 md:pt-5">
          <ProductGallery images={images} name={name} />
          <div className="px-5 pt-[18px] md:px-0 md:pt-0">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy md:mb-2 md:text-[11px]">
              {typeName}
            </p>
            <h1 className="mb-2 font-serif text-[25px] font-semibold leading-[1.25] text-ink md:mb-3 md:text-[34px] md:leading-[1.2]">
              {name}
            </h1>
            <p className="mb-[18px] text-[13.5px] leading-[1.65] text-muted md:mb-[22px] md:text-[14.5px] md:leading-[1.7]">
              {localized(
                product.shortDescriptionVi,
                product.shortDescriptionEn,
                locale,
              )}
            </p>
            <div className="mb-0 md:mb-[22px]">
              <SpecTable rows={rows} />
            </div>
            <DetailCtaInline locale={locale} />
          </div>
        </div>

        {blocks.length > 0 && (
          <div className="mx-auto max-w-[720px] px-5 pt-6 md:px-0 md:pt-[52px]">
            <BlockRenderer blocks={blocks} />
          </div>
        )}

        {related.length > 0 && (
          <div className="px-5 pt-[26px] md:px-0 md:pt-14">
            <p className="mb-3 border-t border-line pt-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint md:mb-4 md:pt-[22px] md:text-[11px]">
              {localized("Sản phẩm liên quan", "Related products", locale)}
            </p>
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-[22px]">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  locale={locale}
                  showCategory={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <DetailCtaSticky locale={locale} />
    </main>
  );
}

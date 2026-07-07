import Link from "next/link";
import { PartnerCarousel } from "../../components/partner-carousel";
import { ProductCard } from "../../components/product-card";
import { StripedPlaceholder } from "../../components/striped-placeholder";
import { ZaloButton } from "../../components/zalo-button";
import { getFeaturedProducts, getProductTypes } from "../../lib/catalog/queries";
import { getPartners } from "../../lib/partners/queries";
import { isLocale, localized, type Locale } from "../../lib/i18n";
import { localePath } from "../../lib/site";

/** Homepage per mockups 2d (desktop) and 2e (mobile) — US-004. */

function SecondaryButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[50px] items-center justify-center rounded-full border-[1.5px] border-ink px-6 text-sm font-semibold text-ink md:h-[52px] md:text-[14.5px]"
    >
      {label}
    </Link>
  );
}

function SectionHeading({
  title,
  linkHref,
  linkLabel,
}: {
  title: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="font-serif text-[19px] font-semibold text-ink md:text-[26px]">
        {title}
      </h2>
      {linkHref && (
        <Link
          href={linkHref}
          className="text-xs font-semibold text-navy hover:text-zalo md:text-[13px]"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const [featured, types, partners] = await Promise.all([
    getFeaturedProducts(3),
    getProductTypes(),
    getPartners(),
  ]);
  const listingPath = localePath(locale, "/san-pham");

  const trustBand = [
    {
      number: localized("20 năm", "20 years", locale),
      desktop: localized(
        "kinh nghiệm in ấn & gia công",
        "of printing & finishing experience",
        locale,
      ),
      mobile: localized("kinh nghiệm", "experience", locale),
    },
    {
      // Placeholder figure — owner to confirm the real number (US-004 checklist).
      number: "200+",
      desktop: localized("doanh nghiệp đã hợp tác", "businesses served", locale),
      mobile: localized("đối tác", "partners", locale),
    },
    {
      number: "24h",
      desktop: localized(
        "in nhanh với ấn phẩm phổ thông",
        "quick printing for standard items",
        locale,
      ),
      mobile: localized("in nhanh", "quick print", locale),
    },
  ];

  return (
    <main className="flex-1 pb-5 md:pb-0">
      {/* Hero — desktop: text | image; mobile: image first */}
      <div className="mx-auto grid w-full max-w-[1200px] md:grid-cols-[1fr_1.1fr]">
        <StripedPlaceholder
          className="h-[230px] w-full !rounded-none md:hidden"
          label={localized("Ảnh xưởng in", "Print workshop photo", locale)}
        />
        <div className="flex flex-col justify-center px-5 pt-[22px] md:px-9 md:py-[70px] md:pr-12">
          <p className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy md:mb-3.5 md:text-[11px]">
            {localized("Photocopy & in ấn · từ 2006", "Print & copy · since 2006", locale)}
          </p>
          <h1 className="mb-3 font-serif text-[28px] font-semibold leading-[1.2] text-ink md:mb-[18px] md:text-[44px] md:leading-[1.15]">
            {localized(
              "In ấn chỉn chu cho doanh nghiệp của bạn",
              "Meticulous printing for your business",
              locale,
            )}
          </h1>
          <p className="mb-[18px] max-w-[420px] text-[13.5px] leading-[1.7] text-muted md:mb-7 md:text-[15px] md:leading-[1.75]">
            {localized(
              "Danh thiếp, catalogue, tờ rơi, hộp & túi giấy, tem nhãn — 20 năm làm nghề, tư vấn chất liệu tận tình, giao đúng hẹn.",
              "Business cards, catalogues, flyers, paper boxes & bags, labels — 20 years in the trade, honest material advice, on-time delivery.",
              locale,
            )}
          </p>
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-3">
            <ZaloButton
              size="lg"
              prominent
              label={localized("Báo giá qua Zalo", "Quote on Zalo", locale)}
            />
            <SecondaryButton
              href={listingPath}
              label={localized("Xem sản phẩm", "Browse products", locale)}
            />
          </div>
        </div>
        <StripedPlaceholder
          className="hidden min-h-[420px] w-full !rounded-none md:block"
          label={localized("Ảnh xưởng in", "Print workshop photo", locale)}
        />
      </div>

      {/* Trust band */}
      <div className="mx-auto mt-6 grid w-full max-w-[1200px] grid-cols-3 border-y border-line max-md:mx-5 max-md:w-auto md:mt-0">
        {trustBand.map((cell, index) => (
          <div
            key={cell.number}
            className={`px-1.5 py-4 text-center md:px-9 md:py-7 md:text-left ${
              index < 2 ? "border-r border-line" : ""
            }`}
          >
            <p className="font-serif text-xl font-semibold text-ink md:text-[34px]">
              {cell.number}
            </p>
            <p className="mt-0.5 text-[10px] text-muted md:mt-1 md:text-[12.5px]">
              <span className="md:hidden">{cell.mobile}</span>
              <span className="hidden md:inline">{cell.desktop}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-9">
        {/* Featured products */}
        <section className="pt-6 md:pt-[52px]">
          <SectionHeading
            title={localized("Sản phẩm nổi bật", "Featured products", locale)}
            linkHref={listingPath}
            linkLabel={localized("Tất cả sản phẩm →", "All products →", locale)}
          />
          <div className="grid grid-cols-2 gap-3.5 pt-3.5 md:grid-cols-3 md:gap-6 md:pt-[22px]">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                showMeta={false}
              />
            ))}
          </div>
        </section>

        {/* Categories — desktop only per mockup 2e */}
        <section className="hidden pt-12 md:block">
          <SectionHeading
            title={localized("Danh mục ấn phẩm", "Product categories", locale)}
          />
          <div className="grid grid-cols-6 gap-3.5 pt-[18px]">
            {types.map((type) => (
              <Link
                key={type.id}
                href={`${listingPath}?cat=${type.slug}`}
                className="rounded-xl border border-line bg-white px-3.5 py-4 text-center"
              >
                <StripedPlaceholder className="mb-2.5 h-14 w-full" />
                <p className="text-[12.5px] font-semibold text-ink">
                  {localized(type.nameVi, type.nameEn, locale)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Customers / partners logo carousel (addition to mockup, 2026-07-08) */}
        <section className="pt-7 md:pt-12">
          <SectionHeading
            title={localized("Khách hàng đã tin tưởng", "Trusted by businesses", locale)}
          />
          <div className="pt-4 md:pt-[22px]">
            <PartnerCarousel partners={partners} />
          </div>
        </section>

        {/* CTA band */}
        <div className="mt-6 flex flex-col items-center gap-3.5 rounded-xl bg-navy px-5 py-[22px] text-center md:mt-[52px] md:flex-row md:items-center md:justify-between md:gap-6 md:px-11 md:py-10 md:text-left">
          <div>
            <h2 className="mb-1.5 font-serif text-lg font-semibold text-paper md:text-2xl">
              {localized(
                "Chưa biết chọn chất liệu nào?",
                "Not sure which material to pick?",
                locale,
              )}
            </h2>
            <p className="text-xs leading-[1.6] text-[#AEBDD4] md:text-[13.5px]">
              {localized(
                "Gửi mẫu hoặc ý tưởng qua Zalo — chúng tôi tư vấn miễn phí trong giờ làm việc.",
                "Send a sample or an idea via Zalo — free advice during business hours.",
                locale,
              )}
            </p>
          </div>
          <div className="shrink-0">
            <ZaloButton
              size="md"
              label={localized("Nhắn Zalo ngay", "Message us on Zalo", locale)}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

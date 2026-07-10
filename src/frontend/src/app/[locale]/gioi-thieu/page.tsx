import type { Metadata } from "next";
import { StripedPlaceholder } from "../../../components/striped-placeholder";
import { TrustBand } from "../../../components/trust-band";
import { ZaloButton } from "../../../components/zalo-button";
import { getSiteContent } from "../../../lib/site-content/seed";
import { isLocale, localized, type Locale } from "../../../lib/i18n";
import { pageAlternates, pageOpenGraph } from "../../../lib/seo";

/** About page per mockups 2h (desktop) and 3b (mobile) — US-006. */

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const title = localized(
    "Giới thiệu — Photocopy Hoàng Dung",
    "About — Photocopy Hoang Dung",
    locale,
  );
  const description = localized(
    "Một xưởng in gia đình, làm nghề từ 2006 — in offset, in nhanh và gia công sau in.",
    "A family print shop working since 2006 — offset printing, quick printing, and finishing.",
    locale,
  );
  return {
    title,
    description,
    alternates: pageAlternates(locale, "/gioi-thieu"),
    openGraph: pageOpenGraph(locale, "/gioi-thieu", title, description),
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const content = await getSiteContent();

  return (
    <main className="flex-1 pb-5 md:pb-[52px]">
      <div className="mx-auto max-w-[760px] px-5 pt-3.5 text-center md:pt-14">
        <p className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy md:mb-3 md:text-[11px]">
          {localized("Giới thiệu", "About", locale)}
        </p>
        <h1 className="mb-3 font-serif text-[26px] font-semibold leading-[1.25] text-ink md:mb-[18px] md:text-[38px] md:leading-[1.2]">
          {localized(
            "Một xưởng in gia đình, làm nghề từ 2006",
            "A family print shop, in the trade since 2006",
            locale,
          )}
        </h1>
        <p className="text-[13.5px] leading-[1.75] text-muted md:text-[15px] md:leading-[1.8]">
          {localized(content.storyVi, content.storyEn, locale)}
        </p>
      </div>

      {/* Photos: two on desktop, one full-bleed on mobile */}
      <div className="mx-auto w-full max-w-[1200px] pt-5 md:grid md:grid-cols-2 md:gap-6 md:px-9 md:pt-10">
        <StripedPlaceholder
          className="h-[210px] w-full !rounded-none md:h-[280px] md:!rounded-[2px]"
          label={localized("Ảnh xưởng in", "Print workshop photo", locale)}
        />
        <StripedPlaceholder
          className="hidden h-[280px] w-full md:block"
          label={localized("Ảnh đội ngũ / máy in", "Team / press photo", locale)}
        />
      </div>

      {/* Trust band — mobile only per mockups (2h desktop has none) */}
      <div className="pt-5 md:hidden">
        <TrustBand locale={locale} />
      </div>

      <div className="mx-auto grid max-w-[900px] gap-[18px] px-5 pt-6 md:grid-cols-3 md:gap-6 md:px-9 md:pt-11">
        {content.values.map((value) => (
          <div key={value.titleVi} className="md:text-center">
            <p className="mb-1 font-serif text-[17px] font-semibold text-ink md:mb-1.5 md:text-xl">
              {localized(value.titleVi, value.titleEn, locale)}
            </p>
            <p className="text-[13px] leading-[1.7] text-muted">
              {localized(value.textVi, value.textEn, locale)}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile-only CTA card */}
      <div className="mx-4 mt-6 rounded-xl bg-navy px-5 py-[22px] text-center md:hidden">
        <h2 className="mb-1.5 font-serif text-lg font-semibold text-paper">
          {localized("Ghé xưởng hoặc nhắn Zalo", "Visit us or message on Zalo", locale)}
        </h2>
        <p className="mb-3.5 text-xs leading-[1.6] text-[#AEBDD4]">
          {localized(
            "T2–T7: 7:30 – 18:00 · Địa chỉ xưởng in",
            "Mon–Sat: 7:30 – 18:00 · Workshop address",
            locale,
          )}
        </p>
        <ZaloButton
          size="md"
          label={localized("Nhắn Zalo ngay", "Message us on Zalo", locale)}
        />
      </div>
    </main>
  );
}

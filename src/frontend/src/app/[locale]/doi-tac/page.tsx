import type { Metadata } from "next";
import Image from "next/image";
import { ZaloButton } from "../../../components/zalo-button";
import { getPartners } from "../../../lib/partners/queries";
import { isLocale, localized, type Locale } from "../../../lib/i18n";
import { pageAlternates, pageOpenGraph } from "../../../lib/seo";

/** Partners page per mockups 2i (desktop) and 3c (mobile) — US-007. */

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const title = localized(
    "Đối tác — Photocopy Hoàng Dung",
    "Partners — Photocopy Hoang Dung",
    locale,
  );
  const description = localized(
    "Một số đối tác tiêu biểu và ấn phẩm chúng tôi đã thực hiện.",
    "Selected reference clients and the printed work we produced for them.",
    locale,
  );
  return {
    title,
    description,
    alternates: pageAlternates(locale, "/doi-tac"),
    openGraph: pageOpenGraph(locale, "/doi-tac", title, description),
  };
}

export default async function PartnersPage({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const partners = await getPartners();

  return (
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-5 md:px-9 md:pb-12">
      <div className="px-1 pt-2 md:px-0 md:pt-10">
        <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy md:text-[11px] md:tracking-[0.14em]">
          {localized("Đối tác", "Partners", locale)}
        </p>
        <h1 className="mb-1.5 font-serif text-2xl font-semibold leading-[1.25] text-ink md:mb-2 md:text-[32px]">
          {/* "200+" is the same placeholder figure as the trust band (US-004 checklist). */}
          {localized(
            "200+ doanh nghiệp đã tin tưởng",
            "Trusted by 200+ businesses",
            locale,
          )}
        </h1>
        <p className="text-[12.5px] leading-[1.65] text-muted md:text-sm">
          {localized(
            "Một số đối tác tiêu biểu và ấn phẩm chúng tôi đã thực hiện.",
            "Selected reference clients and the printed work we produced for them.",
            locale,
          )}
        </p>
      </div>

      <div className="grid gap-3 pt-[18px] md:grid-cols-3 md:gap-6 md:pt-7">
        {partners.map((partner) => (
          <div
            key={partner.id}
            className="rounded-xl border border-line bg-white p-[18px] md:p-6"
          >
            <div className="mb-2.5 flex items-center gap-3 md:mb-3.5 md:block">
              <div className="flex h-10 w-[88px] shrink-0 items-center justify-center md:h-[52px] md:w-[120px]">
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={120}
                  height={52}
                  unoptimized
                  className="h-full w-auto max-w-full object-contain grayscale"
                />
              </div>
              <p className="font-serif text-[15px] font-semibold text-ink md:mt-0 md:pt-3.5 md:text-base">
                {partner.name}
              </p>
            </div>
            <p className="text-[12.5px] leading-[1.65] text-muted">
              {localized(partner.descriptionVi, partner.descriptionEn, locale)}
            </p>
          </div>
        ))}

        <div className="flex flex-col items-center justify-center rounded-xl border-[1.5px] border-dashed border-[#C9C4BB] p-5 text-center md:p-6">
          <p className="mb-2.5 text-[12.5px] text-muted md:text-[13px]">
            {localized(
              "Bạn muốn thành đối tác tiếp theo?",
              "Want to be our next partner?",
              locale,
            )}
          </p>
          <ZaloButton
            size="sm"
            label={localized("Nhắn Zalo", "Message us", locale)}
          />
        </div>
      </div>
    </main>
  );
}

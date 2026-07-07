import { isLocale, localized, type Locale } from "../../lib/i18n";

/**
 * Placeholder home page proving the scaffold: SSR, tokens, and both fonts.
 * The real home page (mockups 2d/2e) arrives with epic E02.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
        {localized("Photocopy & in ấn · từ 2006", "Print & copy · since 2006", locale)}
      </p>
      <h1 className="font-serif text-4xl font-semibold text-ink">
        Hoàng Dung<span className="text-navy">.</span>
      </h1>
      <p className="max-w-md text-[15px] leading-[1.7] text-muted">
        {localized(
          "Website đang được xây dựng. Danh thiếp, catalogue, tờ rơi, hộp giấy, túi giấy, tem nhãn — sắp ra mắt.",
          "This website is under construction. Business cards, catalogues, flyers, paper boxes, paper bags, labels — coming soon.",
          locale,
        )}
      </p>
    </main>
  );
}

import { localized, type Locale } from "../lib/i18n";

/**
 * 3-number trust band (mockups 2d/2e, reused on the About page's mobile
 * layout per 3b). The "200+" figure is a placeholder until the owner
 * confirms the real number (US-004 human checklist).
 */
export function TrustBand({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const cells = [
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
    <div
      className={`mx-auto grid w-full max-w-[1200px] grid-cols-3 border-y border-line max-md:mx-5 max-md:w-auto ${className}`}
    >
      {cells.map((cell, index) => (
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
  );
}

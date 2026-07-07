import { localized, type Locale } from "../lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-14 bg-ink px-4 py-10 md:px-9">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="font-serif text-[19px] font-semibold text-paper">
            Hoàng Dung<span className="text-[#7E93B5]">.</span>
          </span>
          <p className="mt-2.5 max-w-[300px] text-[12.5px] leading-[1.7] text-faint">
            {localized(
              "Photocopy & in ấn Hoàng Dung — 20 năm đồng hành cùng doanh nghiệp. In offset, in nhanh, gia công sau in.",
              "Hoang Dung print & copy — 20 years alongside businesses. Offset printing, quick printing, post-press finishing.",
              locale,
            )}
          </p>
        </div>
        <div>
          <p className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            {localized("Liên hệ", "Contact", locale)}
          </p>
          <p className="mb-1.5 text-[12.5px] text-[#C9C4BB]">0xx xxx xxxx</p>
          <p className="mb-1.5 text-[12.5px] text-[#C9C4BB]">hoangdung@email.com</p>
          <p className="text-[12.5px] text-[#C9C4BB]">
            {localized("Địa chỉ xưởng in", "Print workshop address", locale)}
          </p>
        </div>
        <div>
          <p className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            {localized("Giờ làm việc", "Working hours", locale)}
          </p>
          <p className="mb-1.5 text-[12.5px] text-[#C9C4BB]">
            {localized("T2–T7: 7:30 – 18:00", "Mon–Sat: 7:30 – 18:00", locale)}
          </p>
          <p className="text-[12.5px] text-[#C9C4BB]">
            {localized("CN: nghỉ", "Sun: closed", locale)}
          </p>
        </div>
      </div>
    </footer>
  );
}

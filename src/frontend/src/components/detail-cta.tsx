import QRCode from "qrcode";
import { localized, type Locale } from "../lib/i18n";
import { telHref, zaloHref } from "../lib/site";
import { ZaloButton } from "./zalo-button";

function CallButton({ locale, sizeClass }: { locale: Locale; sizeClass: string }) {
  return (
    <a
      href={telHref()}
      aria-label={localized("Gọi điện", "Call us", locale)}
      className={`flex shrink-0 items-center justify-center rounded-full border border-line bg-white ${sizeClass}`}
    >
      ✆
    </a>
  );
}

/**
 * Zalo QR for the desktop detail page (SPEC US-5.3): encodes the same
 * zalo.me deep link, generated server-side at build time — no API, nothing
 * stored. No mockup exists; kept as a quiet bordered card so the Zalo pill
 * stays the one prominent CTA on screen.
 */
async function ZaloQr({ locale }: { locale: Locale }) {
  const svg = await QRCode.toString(zaloHref(), {
    type: "svg",
    margin: 0,
    color: { dark: "#1F1D1A", light: "#FFFFFF" },
  });
  return (
    <div
      data-testid="zalo-qr"
      className="mt-4 flex items-center gap-3.5 rounded-xl border border-line bg-white p-3.5"
    >
      <div
        aria-hidden
        className="size-[76px] shrink-0 [&>svg]:size-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="text-xs leading-[1.6] text-muted">
        {localized(
          "Quét mã QR bằng điện thoại để chat Zalo với chúng tôi.",
          "Scan the QR code with your phone to chat with us on Zalo.",
          locale,
        )}
      </p>
    </div>
  );
}

/**
 * Detail-page quote CTA per mockups `2a`/`1b`: the one prominent Zalo pill
 * per screen plus a round call button. Desktop renders inline in the info
 * column (plus the scan-to-chat QR); mobile is a sticky bottom bar with a
 * paper gradient fading above.
 */
export function DetailCtaInline({ locale }: { locale: Locale }) {
  return (
    <div className="hidden md:block">
      <div className="flex gap-3">
        <div className="flex-1">
          <ZaloButton
            size="lg"
            prominent
            fullWidth
            label={localized("Liên hệ báo giá qua Zalo", "Get a quote on Zalo", locale)}
          />
        </div>
        <CallButton locale={locale} sizeClass="size-[54px] text-lg" />
      </div>
      <p className="mt-3 text-center text-xs text-faint">
        {localized(
          "Phản hồi trong giờ làm việc · 20 năm kinh nghiệm in ấn",
          "We reply during business hours · 20 years of printing experience",
          locale,
        )}
      </p>
      <ZaloQr locale={locale} />
    </div>
  );
}

export function DetailCtaSticky({ locale }: { locale: Locale }) {
  return (
    <div className="js-sticky-cta fixed inset-x-0 bottom-0 z-30 md:hidden">
      <div className="bg-gradient-to-t from-paper from-70% to-transparent px-4 pb-4 pt-6">
        <div className="flex gap-2.5">
          <div className="flex-1">
            <ZaloButton
              size="lg"
              prominent
              fullWidth
              label={localized("Báo giá qua Zalo", "Quote on Zalo", locale)}
            />
          </div>
          <CallButton locale={locale} sizeClass="size-[52px] text-[17px]" />
        </div>
      </div>
    </div>
  );
}

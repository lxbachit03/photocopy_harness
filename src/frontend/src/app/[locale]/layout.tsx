import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { isLocale, locales, type Locale } from "../../lib/i18n";
import "../globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const metadataByLocale: Record<Locale, Metadata> = {
  vi: {
    title: "Photocopy Hoàng Dung — In ấn chuyên nghiệp từ 2006",
    description:
      "Danh thiếp, catalogue, tờ rơi, hộp giấy, túi giấy, tem nhãn. Xưởng in gia đình 20 năm kinh nghiệm.",
  },
  en: {
    title: "Photocopy Hoang Dung — Professional printing since 2006",
    description:
      "Business cards, catalogues, flyers, paper boxes, paper bags, labels. A family print shop with 20 years of experience.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataByLocale[isLocale(locale) ? locale : "vi"];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}

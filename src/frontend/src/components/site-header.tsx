"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localized, type Locale } from "../lib/i18n";
import { localePath, navItems } from "../lib/site";
import { ZaloButton } from "./zalo-button";

function LanguageToggle({ locale, pathname }: { locale: Locale; pathname: string }) {
  const rest = pathname.replace(/^\/(vi|en)(?=\/|$)/, "");
  return (
    <span className="text-xs font-semibold text-ink">
      {locale === "vi" ? (
        <>
          VI <span className="text-[#C9C4BB]">/</span>{" "}
          <Link href={`/en${rest}`} className="text-faint hover:text-zalo">
            EN
          </Link>
        </>
      ) : (
        <>
          <Link href={`/vi${rest}`} className="text-faint hover:text-zalo">
            VI
          </Link>{" "}
          <span className="text-[#C9C4BB]">/</span> EN
        </>
      )}
    </span>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? localePath(locale);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    const full = localePath(locale, href);
    return href === "" ? pathname === full : pathname.startsWith(full);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 md:h-[66px] md:px-9">
        <Link href={localePath(locale)} className="flex items-center">
          <Image
            src="/header-logo/logo.svg"
            alt="Photocopy Hoàng Dung"
            width={180}
            height={30}
            unoptimized
            className="h-[26px] w-auto md:h-[30px]"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-[26px] text-[13.5px] text-body md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className={
                isActive(item.href)
                  ? "border-b-2 border-navy pb-0.5 font-semibold text-navy"
                  : "hover:text-zalo"
              }
            >
              {localized(item.labelVi, item.labelEn, locale)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-[18px] md:flex">
          <LanguageToggle locale={locale} pathname={pathname} />
          <ZaloButton size="sm" label={localized("Báo giá Zalo", "Quote on Zalo", locale)} />
        </div>

        {/* Mobile: toggle + hamburger */}
        <div className="flex items-center gap-3.5 md:hidden">
          <LanguageToggle locale={locale} pathname={pathname} />
          <button
            type="button"
            aria-label={localized("Mở menu", "Open menu", locale)}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1"
          >
            <span className="h-[1.5px] w-[18px] bg-ink" />
            <span className="h-[1.5px] w-[18px] bg-ink" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav className="border-t border-line bg-paper px-4 pb-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-11 items-center border-b border-line text-sm ${
                isActive(item.href) ? "font-semibold text-navy" : "text-body"
              }`}
            >
              {localized(item.labelVi, item.labelEn, locale)}
            </Link>
          ))}
          <div className="pt-4">
            <ZaloButton size="sm" label={localized("Báo giá Zalo", "Quote on Zalo", locale)} />
          </div>
        </nav>
      )}
    </header>
  );
}

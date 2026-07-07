import type { Locale } from "./i18n";

/** Placeholder number until the owner provides the real Zalo phone. */
const zaloPhone = process.env.NEXT_PUBLIC_ZALO_PHONE || "0900000000";

export function zaloHref(): string {
  return `https://zalo.me/${zaloPhone}`;
}

export function telHref(): string {
  return `tel:${zaloPhone}`;
}

export interface NavItem {
  href: string;
  labelVi: string;
  labelEn: string;
}

/** Public nav per the design handoff header spec. */
export const navItems: NavItem[] = [
  { href: "", labelVi: "Trang chủ", labelEn: "Home" },
  { href: "/san-pham", labelVi: "Sản phẩm", labelEn: "Products" },
  { href: "/blog", labelVi: "Blog", labelEn: "Blog" },
  { href: "/gioi-thieu", labelVi: "Giới thiệu", labelEn: "About" },
  { href: "/doi-tac", labelVi: "Đối tác", labelEn: "Partners" },
];

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

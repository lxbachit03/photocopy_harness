import type { Metadata } from "next";
import Link from "next/link";
import { FilterChips } from "../../../components/filter-chips";
import { StripedPlaceholder } from "../../../components/striped-placeholder";
import {
  formatPostDate,
  getPostCategories,
  getPosts,
  postCategoryOf,
  postTitle,
} from "../../../lib/blog/queries";
import type { Post } from "../../../lib/blog/types";
import { isLocale, localized, type Locale } from "../../../lib/i18n";
import { pageAlternates, pageOpenGraph } from "../../../lib/seo";
import { localePath } from "../../../lib/site";

/** Blog list per mockups 2f (desktop) and 3a (mobile) — US-005. */

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cat?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const title = localized(
    "Kiến thức in ấn — Photocopy Hoàng Dung",
    "Printing know-how — Photocopy Hoang Dung",
    locale,
  );
  const description = localized(
    "Bài viết về chất liệu, kỹ thuật và quy trình in ấn từ xưởng in 20 năm kinh nghiệm.",
    "Articles on materials, techniques, and printing process from a 20-year print shop.",
    locale,
  );
  return {
    title,
    description,
    alternates: pageAlternates(locale, "/blog"),
    openGraph: pageOpenGraph(locale, "/blog", title, description),
  };
}

function postMeta(post: Post, locale: Locale): string {
  const category = postCategoryOf(post);
  return `${localized(category.labelVi, category.labelEn, locale)} · ${formatPostDate(post.publishedAt!, locale)}`;
}

function postHref(post: Post, locale: Locale): string {
  const slug = locale === "en" && post.slugEn ? post.slugEn : post.slugVi;
  return localePath(locale, `/blog/${slug}`);
}

export default async function BlogListPage({ params, searchParams }: PageProps) {
  const [{ locale: raw }, { cat }] = await Promise.all([params, searchParams]);
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const [categories, items] = await Promise.all([
    getPostCategories(),
    getPosts({ cat }),
  ]);
  const [featured, ...rest] = items;

  return (
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-6 md:px-9 md:pb-11">
      <div className="px-1 pt-2 md:px-0 md:pt-10">
        <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy md:text-[11px] md:tracking-[0.14em]">
          Blog
        </p>
        <h1 className="font-serif text-2xl font-semibold text-ink md:text-[32px]">
          {localized("Kiến thức in ấn", "Printing know-how", locale)}
        </h1>
      </div>

      <div className="pt-3.5 md:pt-5">
        <FilterChips
          items={categories.map((c) => ({ slug: c.slug, labelVi: c.labelVi, labelEn: c.labelEn }))}
          basePath="/blog"
          locale={locale}
          activeCat={cat}
        />
      </div>

      {items.length === 0 ? (
        <p className="pt-8 text-center text-[13px] text-muted">
          {localized(
            "Chưa có bài viết trong chuyên mục này.",
            "No posts in this category yet.",
            locale,
          )}
        </p>
      ) : (
        <>
          {/* Featured post */}
          <Link
            href={postHref(featured, locale)}
            className="group grid gap-0 pt-[18px] md:grid-cols-[1.2fr_1fr] md:items-center md:gap-8 md:pt-[26px]"
          >
            <div className="overflow-hidden rounded-[2px]">
              <StripedPlaceholder className="h-[180px] w-full transition-transform duration-200 ease-out group-hover:scale-[1.02] md:h-[300px]" />
            </div>
            <div>
              <p className="mb-1.5 pt-2.5 text-[11px] text-faint md:mb-2 md:pt-0">
                {postMeta(featured, locale)}
              </p>
              <h2 className="mb-1.5 font-serif text-[19px] font-semibold leading-[1.35] text-ink md:mb-2.5 md:text-[26px] md:leading-[1.3]">
                {postTitle(featured, locale)}
              </h2>
              <p className="mb-0 text-[13px] leading-[1.65] text-muted md:mb-4 md:text-[13.5px] md:leading-[1.75]">
                {localized(featured.metaDescriptionVi, featured.metaDescriptionEn, locale)}
              </p>
              <span className="hidden text-[13px] font-semibold text-navy group-hover:text-zalo md:inline">
                {localized("Đọc tiếp →", "Read more →", locale)}
              </span>
            </div>
          </Link>

          {/* Remaining posts: rows on mobile, 3-col cards on desktop */}
          {rest.length > 0 && (
            <div className="flex flex-col gap-4 pt-[22px] md:grid md:grid-cols-3 md:gap-6 md:pt-10">
              {rest.map((post) => (
                <Link
                  key={post.id}
                  href={postHref(post, locale)}
                  className="group flex items-start gap-3.5 border-t border-line pt-4 md:flex-col md:gap-0 md:border-0 md:pt-0"
                >
                  <div className="flex-1 md:order-last md:flex-none">
                    <p className="mb-1 text-[10.5px] text-faint md:mt-2.5 md:text-[11px]">
                      {postMeta(post, locale)}
                    </p>
                    <p className="font-serif text-[15px] font-semibold leading-[1.4] text-ink md:text-[16.5px]">
                      {postTitle(post, locale)}
                    </p>
                  </div>
                  <div className="h-[72px] w-24 shrink-0 overflow-hidden rounded-[2px] md:h-[170px] md:w-full">
                    <StripedPlaceholder className="size-full transition-transform duration-200 ease-out group-hover:scale-[1.02]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}

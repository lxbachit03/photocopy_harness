import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlockRenderer } from "../../../../components/block-renderer";
import { StripedPlaceholder } from "../../../../components/striped-placeholder";
import { ZaloButton } from "../../../../components/zalo-button";
import {
  formatPostDate,
  getPostBySlug,
  postCategoryOf,
  postTitle,
  readMinutes,
} from "../../../../lib/blog/queries";
import { isLocale, localized, type Locale } from "../../../../lib/i18n";
import { pageAlternates, pageOpenGraph, postPagePath } from "../../../../lib/seo";

/** Blog detail per mockup 2g (mobile; desktop = 720px centered) — US-005. */

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const path = postPagePath(post);
  const title =
    localized(post.metaTitleVi ?? "", post.metaTitleEn, locale) ||
    `${postTitle(post, locale)} — Photocopy Hoàng Dung`;
  const description = localized(
    post.metaDescriptionVi,
    post.metaDescriptionEn,
    locale,
  );
  return {
    title,
    description,
    alternates: pageAlternates(locale, path),
    openGraph: pageOpenGraph(locale, path, title, description, {
      type: "article",
    }),
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "vi";
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const category = postCategoryOf(post);
  const blocks =
    locale === "en" && post.contentEn ? post.contentEn : post.contentVi;
  const minutes = readMinutes(blocks);

  return (
    <main className="flex-1 pb-6 md:pb-12">
      <div className="mx-auto max-w-[720px] px-5 pt-3.5 md:px-0 md:pt-12">
        <p className="mb-2 text-[11px] text-faint">
          {localized(category.labelVi, category.labelEn, locale)} ·{" "}
          {formatPostDate(post.publishedAt!, locale)} ·{" "}
          {localized(`${minutes} phút đọc`, `${minutes} min read`, locale)}
        </p>
        <h1 className="mb-3.5 font-serif text-2xl font-semibold leading-[1.3] text-ink md:mb-5 md:text-[34px] md:leading-[1.25]">
          {postTitle(post, locale)}
        </h1>
      </div>

      {/* Cover: full-bleed on mobile, inside the column on desktop */}
      <div className="mx-auto max-w-[720px]">
        <StripedPlaceholder
          className="h-[200px] w-full !rounded-none md:h-[300px] md:!rounded-[2px]"
          label={localized("Ảnh cover bài viết", "Post cover image", locale)}
        />
      </div>

      <div className="mx-auto max-w-[720px] px-5 pt-5 md:px-0 md:pt-7">
        <BlockRenderer blocks={blocks} />
      </div>

      {/* Consultation CTA card */}
      <div className="mx-4 mt-1.5 md:mx-auto md:mt-6 md:max-w-[720px]">
        <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 md:p-5">
          <div className="flex-1">
            <p className="mb-0.5 text-[13px] font-bold text-ink md:text-sm">
              {localized("Cần tư vấn chất liệu?", "Need material advice?", locale)}
            </p>
            <p className="text-[11.5px] text-muted md:text-xs">
              {localized(
                "Gửi thiết kế qua Zalo, nhận báo giá nhanh.",
                "Send your design via Zalo for a quick quote.",
                locale,
              )}
            </p>
          </div>
          <div className="shrink-0">
            <ZaloButton size="sm" label="Zalo" />
          </div>
        </div>
      </div>
    </main>
  );
}

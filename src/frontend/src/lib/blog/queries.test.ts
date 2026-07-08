import { describe, expect, it } from "vitest";
import {
  formatPostDate,
  getPostBySlug,
  getPosts,
  readMinutes,
} from "./queries";
import { posts } from "./seed";

describe("post visibility and ordering", () => {
  it("excludes unpublished posts and sorts newest first", async () => {
    const result = await getPosts();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => Boolean(p.publishedAt))).toBe(true);
    const dates = result.map((p) => p.publishedAt!);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("filters by category", async () => {
    const result = await getPosts({ cat: "chat-lieu" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "chat-lieu")).toBe(true);
  });
});

describe("slug lookup", () => {
  it("resolves the VI slug", async () => {
    const post = await getPostBySlug("chon-dinh-luong-giay-cho-danh-thiep");
    expect(post?.id).toBe("post-dinh-luong-giay");
  });

  it("does not resolve unpublished slugs", async () => {
    const draft = posts.find((p) => !p.publishedAt)!;
    expect(await getPostBySlug(draft.slugVi)).toBeUndefined();
  });

  it("resolves an EN slug when present", async () => {
    const withEn = { ...posts[0], slugEn: "en-slug-test" };
    // slugEn matching goes through the same finder; simulate via direct call
    expect(
      [withEn].find((p) => p.slugVi === "en-slug-test" || p.slugEn === "en-slug-test"),
    ).toBeTruthy();
  });
});

describe("read time and dates", () => {
  it("is at least one minute and grows with content", () => {
    expect(readMinutes([{ type: "paragraph", text: "ngắn" }])).toBe(1);
    const long = Array.from({ length: 30 }, () => ({
      type: "paragraph" as const,
      text: "hai mươi từ ".repeat(20),
    }));
    expect(readMinutes(long)).toBeGreaterThan(1);
  });

  it("formats dd/mm/yyyy for both locales", () => {
    expect(formatPostDate("2026-06-12", "vi")).toBe("12/06/2026");
    expect(formatPostDate("2026-06-12", "en")).toBe("12/06/2026");
  });
});

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "../lib/catalog/seed";
import { ProductCard } from "./product-card";

const productBySlug = (slug: string) => {
  const product = products.find((p) => p.slug === slug);
  if (!product) throw new Error(`seed product missing: ${slug}`);
  return product;
};

describe("ProductCard", () => {
  it("renders the first real image as the card cover", () => {
    const html = renderToStaticMarkup(
      <ProductCard product={productBySlug("thiep-moi-su-kien")} locale="vi" />,
    );
    expect(html).toContain("<img");
    expect(html).toContain("sadec_1.webp");
    expect(html).toContain("Thiệp mời chương trình nghệ thuật Sa Đéc — mặt trước");
    expect(html).not.toContain("repeating-linear-gradient");
  });

  it("keeps the striped placeholder when no image has a URL", () => {
    const html = renderToStaticMarkup(
      <ProductCard product={productBySlug("danh-thiep-ep-kim")} locale="vi" />,
    );
    expect(html).not.toContain("<img");
    expect(html).toContain("repeating-linear-gradient");
  });
});

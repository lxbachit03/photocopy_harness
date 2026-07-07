import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { Block } from "../lib/catalog/types";
import { BlockRenderer } from "./block-renderer";

const render = (blocks: Block[]) =>
  renderToStaticMarkup(<BlockRenderer blocks={blocks} />);

describe("BlockRenderer", () => {
  it("renders a heading block as an H2", () => {
    const html = render([{ type: "heading", text: "Vì sao chọn ép kim?" }]);
    expect(html).toContain("<h2");
    expect(html).toContain("Vì sao chọn ép kim?");
  });

  it("renders a paragraph block", () => {
    const html = render([{ type: "paragraph", text: "Nội dung đoạn văn." }]);
    expect(html).toContain("<p");
    expect(html).toContain("Nội dung đoạn văn.");
  });

  it("renders an image block with the alt available as its label", () => {
    const html = render([{ type: "image", src: "", alt: "Ảnh ép kim" }]);
    expect(html).toContain('aria-label="Ảnh ép kim"');
  });

  it("renders an imageText block with text and swappable side", () => {
    const html = render([
      { type: "imageText", src: "", alt: "Ảnh", text: "Chú giải", imageSide: "right" },
    ]);
    expect(html).toContain("Chú giải");
    expect(html).toContain("order-last");
  });

  it("renders a quote block with an uppercase source line", () => {
    const html = render([
      { type: "quote", text: "Cam kết chất lượng.", source: "Khách hàng" },
    ]);
    expect(html).toContain("Cam kết chất lượng.");
    expect(html).toContain("— Khách hàng");
    expect(html).toContain("uppercase");
  });

  it("renders a compare block as two titled cards", () => {
    const html = render([
      {
        type: "compare",
        leftTitle: "In offset",
        leftText: "Số lượng lớn",
        rightTitle: "In nhanh",
        rightText: "Lấy trong ngày",
      },
    ]);
    expect(html).toContain("In offset");
    expect(html).toContain("In nhanh");
    expect(html).toContain("Lấy trong ngày");
  });

  it("skips unknown block types with a warning instead of crashing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const blocks = [
      { type: "video", src: "x" } as unknown as Block,
      { type: "paragraph", text: "Vẫn render." } as Block,
    ];
    const html = render(blocks);
    expect(html).toContain("Vẫn render.");
    expect(html).not.toContain("video");
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });
});

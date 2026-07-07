import { describe, expect, it } from "vitest";
import { products, productTypes } from "./seed";
import { specRows } from "./specs";
import type { Product } from "./types";

const epKim = products.find((p) => p.id === "p-danh-thiep-ep-kim")!;
const danhThiep = productTypes.find((t) => t.id === "pt-danh-thiep")!;

describe("specRows", () => {
  it("maps every schema field with its value, in schema order", () => {
    const rows = specRows(danhThiep, epKim, "vi");
    expect(rows.map((r) => r.key)).toEqual([
      "size",
      "material",
      "gsm",
      "lamination",
      "moq",
    ]);
    expect(rows.find((r) => r.key === "size")!.value).toBe("90 × 54 mm");
  });

  it("localizes labels and falls back to VI when EN is missing", () => {
    const vi = specRows(danhThiep, epKim, "vi");
    const en = specRows(danhThiep, epKim, "en");
    expect(vi.find((r) => r.key === "size")!.label).toBe("Khổ giấy");
    expect(en.find((r) => r.key === "size")!.label).toBe("Size");

    const typeNoEn = {
      ...danhThiep,
      specSchema: [{ key: "size", labelVi: "Khổ giấy", kind: "text" as const }],
    };
    expect(specRows(typeNoEn, epKim, "en")[0].label).toBe("Khổ giấy");
  });

  it("skips schema fields the product has no value for", () => {
    const partial: Product = { ...epKim, specs: { size: "90 × 54 mm" } };
    const rows = specRows(danhThiep, partial, "vi");
    expect(rows).toHaveLength(1);
    expect(rows[0].key).toBe("size");
  });
});

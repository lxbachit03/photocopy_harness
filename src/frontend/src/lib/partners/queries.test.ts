import { describe, expect, it } from "vitest";
import { getPartners } from "./queries";
import { partners } from "./seed";

describe("getPartners", () => {
  it("returns all seeded partners ordered by sortOrder", async () => {
    const result = await getPartners();
    expect(result).toHaveLength(partners.length);
    const orders = result.map((p) => p.sortOrder);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it("seeds 10 sample partners with logo files", async () => {
    const result = await getPartners();
    expect(result).toHaveLength(10);
    expect(result.every((p) => p.logoUrl.startsWith("/partners/"))).toBe(true);
  });
});

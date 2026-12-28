import { describe, expect, it } from "vitest";

import { categories, filterProducts, getRelatedProducts, products } from "./products";

describe("filterProducts", () => {
  it("returns all products sorted by rank by default", () => {
    const result = filterProducts(products, { query: "", category: "All", sort: "rank" });
    expect(result).toHaveLength(products.length);
    expect(result.map((product) => product.rank)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("filters by category", () => {
    const result = filterProducts(products, { query: "", category: "Analytics", sort: "rank" });
    expect(result.map((product) => product.name)).toEqual(["Pulseboard"]);
  });

  it("matches every query token across name, competitor, category, and tags", () => {
    const result = filterProducts(products, { query: "self hosted", category: "All", sort: "rank" });
    expect(result.map((product) => product.name)).toEqual(["DocLane", "Pulseboard"]);
  });

  it("sorts by name and category", () => {
    const byName = filterProducts(products, { query: "", category: "All", sort: "name" });
    expect(byName.map((product) => product.name)).toEqual([...byName.map((product) => product.name)].sort());
    const byCategory = filterProducts(products, { query: "", category: "All", sort: "category" });
    expect(byCategory[0]?.category).toBe("Analytics");
  });

  it("returns an empty list when nothing matches", () => {
    const result = filterProducts(products, { query: "zzz-no-match", category: "All", sort: "rank" });
    expect(result).toEqual([]);
  });

  it("does not mutate the input list", () => {
    const original = [...products];
    filterProducts(products, { query: "", category: "All", sort: "name" });
    expect(products).toEqual(original);
  });
});

describe("catalog helpers", () => {
  it("derives unique sorted categories", () => {
    expect(categories).toEqual([...categories].sort());
    expect(new Set(categories).size).toBe(categories.length);
  });

  it("prioritises related products from the same category", () => {
    const related = getRelatedProducts("relaydesk", 3);
    expect(related).toHaveLength(3);
    expect(related[0]?.category).toBe("Customer Support");
    expect(related.every((product) => product.slug !== "relaydesk")).toBe(true);
  });

  it("returns no related products for an unknown slug", () => {
    expect(getRelatedProducts("missing")).toEqual([]);
  });
});

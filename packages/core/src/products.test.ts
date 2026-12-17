import { describe, expect, it } from "vitest";
import { productFromSlug, products } from "./products";

describe("product configuration", () => {
  it("defines applications with distinct development ports", () => {
    expect(Object.keys(products)).toEqual(["bailory", "syndory", "renovory"]);
    expect(new Set(Object.values(products).map((product) => product.defaultUrl)).size).toBe(3);
  });

  it("rejects unknown application slugs", () => {
    expect(productFromSlug("bailory")).toBe("bailory");
    expect(productFromSlug("unknown")).toBeUndefined();
  });
});

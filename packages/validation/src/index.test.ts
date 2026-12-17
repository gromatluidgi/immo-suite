import { describe, expect, it } from "vitest";
import { organizationSchema, safeInternalPath } from "./index";

describe("organization input", () => {
  it("accepts and normalizes valid slugs", () => {
    expect(
      organizationSchema.parse({ name: "Mon espace", slug: "mon-espace", type: "personal" }).slug,
    ).toBe("mon-espace");
  });
  it("rejects malformed slugs", () => {
    expect(
      organizationSchema.safeParse({ name: "x", slug: "bad/slug", type: "personal" }).success,
    ).toBe(false);
  });
});

describe("safe internal redirect", () => {
  it("accepts only local absolute paths", () => {
    expect(safeInternalPath("/fr/dashboard")).toBe("/fr/dashboard");
    expect(safeInternalPath("//outside.example")).toBe("/dashboard");
    expect(safeInternalPath("https://outside.example")).toBe("/dashboard");
  });
});

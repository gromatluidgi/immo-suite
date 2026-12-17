import { describe, expect, it } from "vitest";
import { decimalToMinorUnits, formatCurrency, minorUnitsToDecimal, percentageOf } from "./index";

describe("financial arithmetic", () => {
  it("converts minor units with decimal arithmetic", () => {
    expect(minorUnitsToDecimal(1299).toString()).toBe("12.99");
    expect(decimalToMinorUnits("12.995")).toBe(1300);
  });
  it("calculates percentages with decimal arithmetic", () => {
    expect(percentageOf("100.00", "5.5").toFixed(2)).toBe("5.50");
  });
  it("formats using locale-aware currency formatting", () => {
    expect(formatCurrency("12.5")).toContain("12,50");
  });
});

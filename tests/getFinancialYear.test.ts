import { describe, expect, it } from "vitest";
import { getFinancialYear } from "../src";

describe("getFinancialYear", () => {
  it("returns the financial year for dates in April and later", () => {
    expect(getFinancialYear(new Date(2026, 3, 1))).toBe("FY 2026-27");
    expect(getFinancialYear(new Date(2026, 11, 5))).toBe("FY 2026-27");
  });

  it("returns the previous financial year for dates before April", () => {
    expect(getFinancialYear(new Date(2026, 2, 31))).toBe("FY 2025-26");
    expect(getFinancialYear(new Date(2026, 0, 1))).toBe("FY 2025-26");
  });

  it("pads a two-digit end year", () => {
    expect(getFinancialYear(new Date(2099, 11, 31))).toBe("FY 2099-00");
  });

  it("rejects invalid date values", () => {
    expect(() => getFinancialYear(new Date("invalid"))).toThrow(RangeError);
    expect(() => getFinancialYear("2026-04-01" as unknown as Date)).toThrow(
      TypeError,
    );
  });
});

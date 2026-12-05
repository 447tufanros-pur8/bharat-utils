import { describe, expect, it } from "vitest";
import { isValidPincode } from "../src";

describe("isValidPincode", () => {
  it("accepts valid PIN codes", () => {
    expect(isValidPincode("110001")).toBe(true);
    expect(isValidPincode("560034")).toBe(true);
    expect(isValidPincode(" 400001 ")).toBe(true);
  });

  it("accepts one space after the first 3 digits", () => {
    expect(isValidPincode("110 001")).toBe(true);
  });

  it("rejects PIN codes starting with 0", () => {
    expect(isValidPincode("011001")).toBe(false);
  });

  it("rejects the wrong length or non-digits", () => {
    expect(isValidPincode("11001")).toBe(false);
    expect(isValidPincode("1100011")).toBe(false);
    expect(isValidPincode("11000A")).toBe(false);
    expect(isValidPincode("")).toBe(false);
  });
});

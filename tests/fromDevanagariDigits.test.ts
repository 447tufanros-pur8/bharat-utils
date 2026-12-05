import { describe, expect, it } from "vitest";
import { fromDevanagariDigits } from "../src";

describe("fromDevanagariDigits", () => {
  it.each([
    ["२०२६", "2026"],
    ["मूल्य ५००", "मूल्य 500"],
    ["०१२३४५६७८९", "0123456789"],
    ["०1,२.३% 👋", "01,2.3% 👋"],
    ["॥०॰ ١２", "॥0॰ ١２"],
    ["", ""],
  ])("converts only Devanagari digits in %j", (input, expected) => {
    expect(fromDevanagariDigits(input)).toBe(expected);
  });

  it("rejects a non-string input from JavaScript", () => {
    // @ts-expect-error Exercise the runtime behavior for an invalid argument.
    expect(() => fromDevanagariDigits(null)).toThrow(TypeError);
  });
});

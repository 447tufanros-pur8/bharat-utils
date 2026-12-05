import { describe, expect, it } from "vitest";
import { toIST } from "../src";

describe("toIST", () => {
  it.each([
    ["2026-12-05T11:37:00Z", "2026-12-05T17:07:00+05:30"],
    ["2026-12-31T20:00:00Z", "2027-01-01T01:30:00+05:30"],
    ["2026-01-01T18:29:59Z", "2026-01-01T23:59:59+05:30"],
    ["2026-01-01T18:30:00Z", "2026-01-02T00:00:00+05:30"],
    ["2024-02-28T20:00:00Z", "2024-02-29T01:30:00+05:30"],
    ["2024-02-29T20:00:00Z", "2024-03-01T01:30:00+05:30"],
    ["1970-01-01T00:00:00Z", "1970-01-01T05:30:00+05:30"],
    ["2026-12-05T17:07:00+05:30", "2026-12-05T17:07:00+05:30"],
    ["2026-12-05T11:37:00.999Z", "2026-12-05T17:07:00+05:30"],
  ])("converts %s to %s", (input, expected) => {
    expect(toIST(new Date(input))).toBe(expected);
  });

  it("does not mutate the input date", () => {
    const date = new Date("2026-12-31T20:00:00Z");
    const before = date.getTime();
    toIST(date);
    expect(date.getTime()).toBe(before);
  });

  it("rejects an invalid date", () => {
    expect(() => toIST(new Date(NaN))).toThrow(RangeError);
  });

  it.each([null, undefined, "2026-12-05", 0, {}])("rejects non-Date input %s", (input) => {
    expect(() => toIST(input as unknown as Date)).toThrow(TypeError);
  });

  it("rejects a date whose IST offset exceeds the Date range", () => {
    expect(() => toIST(new Date(8.64e15))).toThrow(RangeError);
  });
});

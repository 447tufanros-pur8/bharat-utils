import { describe, expect, it } from "vitest";
import { isValidUPI } from "../src";

describe("isValidUPI", () => {
  it("accepts valid UPI IDs", () => {
    expect(isValidUPI("yogesh@okaxis")).toBe(true);
    expect(isValidUPI("shop.name-1@ybl")).toBe(true);
    expect(isValidUPI("user_99@paytm")).toBe(true);
    expect(isValidUPI(" yogesh@okaxis ")).toBe(true);
  });

  it("rejects IDs without an @", () => {
    expect(isValidUPI("yogesh")).toBe(false);
    expect(isValidUPI("")).toBe(false);
  });

  it("rejects IDs that are too short", () => {
    expect(isValidUPI("a@b")).toBe(false);
    expect(isValidUPI("a@okaxis")).toBe(false);
    expect(isValidUPI("yogesh@b")).toBe(false);
  });

  it("rejects invalid characters", () => {
    expect(isValidUPI("yo gesh@okaxis")).toBe(false);
    expect(isValidUPI("yogesh@ok1axis")).toBe(false);
    expect(isValidUPI("yogesh@@okaxis")).toBe(false);
    expect(isValidUPI("yogesh@ok.axis")).toBe(false);
  });

  it("rejects parts that are too long", () => {
    expect(isValidUPI("a".repeat(257) + "@okaxis")).toBe(false);
    expect(isValidUPI("yogesh@" + "a".repeat(65))).toBe(false);
  });
});

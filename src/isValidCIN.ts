/**
 * Checks whether a string is a validly formatted CIN (Corporate Identification Number).
 *
 * A CIN has 21 characters: "L" (listed) or "U" (unlisted), 5 digits (industry),
 * 2 letters (state), 4 digits (year), 3 letters (company type) and 6 digits.
 * Surrounding spaces are trimmed and lowercase input is accepted.
 *
 * @example
 *   isValidCIN("U72900MH2020PTC123456") // true
 *   isValidCIN("X72900MH2020PTC123456") // false
 */
export function isValidCIN(value: string): boolean {
  if (typeof value !== "string") return false;
  const cleaned = value.trim().toUpperCase();
  return /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(cleaned);
}
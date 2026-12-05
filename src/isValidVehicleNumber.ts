/**
 * Checks whether a string is a valid Indian vehicle registration number.
 *
 * Normal format: 2-letter state code, 1–2 digit RTO code, 0–3 letters, 4 digits.
 * Bharat (BH) series: 2-digit year, "BH", 4 digits, 1–2 letters.
 * Spaces and hyphens are ignored, and case does not matter.
 *
 * @example
 *   isValidVehicleNumber("MH12AB1234") // true
 *   isValidVehicleNumber("ka-01-mj-5678") // true
 *   isValidVehicleNumber("22BH1234AB") // true
 *   isValidVehicleNumber("M12AB1234") // false
 */
export function isValidVehicleNumber(value: string): boolean {
  if (typeof value !== "string") return false;
  const cleaned = value.replace(/[\s-]/g, "").toUpperCase();
  const normal = /^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/;
  const bharat = /^\d{2}BH\d{4}[A-Z]{1,2}$/;
  return normal.test(cleaned) || bharat.test(cleaned);
}
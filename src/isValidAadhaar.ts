/**
 * Validate Aadhaar format with Verhoeff checksum.
 *
 * TODO: Not implemented yet. See GitHub issue #5 and CONTRIBUTING.md.
 *
 * @example
 *   isValidAadhaar("234567890124") // true (dummy number)
 *   isValidAadhaar("2345 6789 0124") // true
 *   isValidAadhaar("234567890125") // false (bad checksum)
 *   isValidAadhaar("123456789012") // false
 */
export function isValidAadhaar(value: string): boolean {
  throw new Error("isValidAadhaar is not implemented yet. Pick up issue #5!");
}

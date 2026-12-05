
/**
 * Validate bank IFSC code.
 *
 * TODO: Not implemented yet. See GitHub issue #3 and CONTRIBUTING.md.
 *
 * @example
 * isValidIFSC("SBIN0001234") // true
 * isValidIFSC("HDFC0ABC123") // true
 * isValidIFSC("SBIN1001234") // false
 */
export function isValidIFSC(value: string): boolean {
  return /^[A-Z]{4}0[A-Z0-9]{6}$/i.test(value);
}

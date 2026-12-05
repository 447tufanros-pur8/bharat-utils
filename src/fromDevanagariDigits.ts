/**
 * Convert Devanagari digits to 0-9.
 *
 * @example
 *   fromDevanagariDigits("२०२६") // "2026"
 *   fromDevanagariDigits("मूल्य ५००") // "मूल्य 500"
 */
export function fromDevanagariDigits(input: string): string {
  const zero = "०".charCodeAt(0);
  return input.replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - zero));
}

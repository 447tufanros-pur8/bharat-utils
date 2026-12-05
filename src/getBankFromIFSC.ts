/**
 * Get bank name from IFSC prefix.
 *
 * TODO: Not implemented yet. See GitHub issue #24 and CONTRIBUTING.md.
 *
 * @example
 *   getBankFromIFSC("SBIN0001234") // "State Bank of India"
 *   getBankFromIFSC("HDFC0000001") // "HDFC Bank"
 *   getBankFromIFSC("ICIC0000001") // "ICICI Bank"
 *   getBankFromIFSC("ZZZZ0000001") // null
 */
export function getBankFromIFSC(ifsc: string): string | null {
  throw new Error("getBankFromIFSC is not implemented yet. Pick up issue #24!");
}

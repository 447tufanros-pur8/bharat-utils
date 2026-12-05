/**
 * Get the Indian financial year label.
 *
 * TODO: Not implemented yet. See GitHub issue #26 and CONTRIBUTING.md.
 *
 * @example
 *   getFinancialYear(new Date(2026, 11, 5)) // "FY 2026-27"
 *   getFinancialYear(new Date(2026, 2, 31)) // "FY 2025-26"
 *   getFinancialYear(new Date(2026, 3, 1)) // "FY 2026-27"
 */
export function getFinancialYear(date: Date): string {
  if (!(date instanceof Date)) {
    throw new TypeError("date must be a Date");
  }

  if (Number.isNaN(date.getTime())) {
    throw new RangeError("date must be a valid Date");
  }

  const year = date.getFullYear();
  const startYear = date.getMonth() >= 3 ? year : year - 1;
  const endYear = (startYear + 1) % 100;

  return `FY ${startYear}-${endYear.toString().padStart(2, "0")}`;
}

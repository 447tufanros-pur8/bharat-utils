## What to do

Return the Indian financial year (April–March) for a date, as `FY YYYY-YY`.

## Signature

```ts
export function getFinancialYear(date: Date): string
```

## Examples

```ts
getFinancialYear(new Date(2026, 11, 5)) // "FY 2026-27"
getFinancialYear(new Date(2026, 2, 31)) // "FY 2025-26"
getFinancialYear(new Date(2026, 3, 1)) // "FY 2026-27"
```

## Files to change

- `src/getFinancialYear.ts`: replace the stub with your implementation
- `tests/getFinancialYear.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

If the month is April (3) or later, the FY starts this year. Otherwise it started last year.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

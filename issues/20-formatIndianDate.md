## What to do

Format a Date as `DD/MM/YYYY` using the date's local day, month and year, with leading zeros.

## Signature

```ts
export function formatIndianDate(date: Date): string
```

## Examples

```ts
formatIndianDate(new Date(2026, 11, 5)) // "05/12/2026"
formatIndianDate(new Date(2027, 0, 26)) // "26/01/2027"
```

## Files to change

- `src/formatIndianDate.ts`: replace the stub with your implementation
- `tests/formatIndianDate.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

`String(n).padStart(2, "0")`. Remember that getMonth() starts at 0.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

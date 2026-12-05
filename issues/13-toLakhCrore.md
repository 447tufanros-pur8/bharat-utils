## What to do

Express a number in lakh or crore, rounded to at most 2 decimals with trailing zeros removed. Below 1 lakh, return the number with Indian grouping.

## Signature

```ts
export function toLakhCrore(amount: number): string
```

## Examples

```ts
toLakhCrore(15000000) // "1.5 crore"
toLakhCrore(10000000) // "1 crore"
toLakhCrore(250000) // "2.5 lakh"
toLakhCrore(99999) // "99,999"
```

## Files to change

- `src/toLakhCrore.ts`: replace the stub with your implementation
- `tests/toLakhCrore.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

1 lakh = 1,00,000. 1 crore = 1,00,00,000.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

## What to do

Format a number as Indian Rupees with lakh/crore grouping and 2 decimals.

## Signature

```ts
export function formatINR(amount: number): string
```

## Examples

```ts
formatINR(1234567) // "₹12,34,567.00"
formatINR(1234567.5) // "₹12,34,567.50"
formatINR(0) // "₹0.00"
formatINR(-1000) // "-₹1,000.00"
```

## Files to change

- `src/formatINR.ts`: replace the stub with your implementation
- `tests/formatINR.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

`new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })` does most of the work.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

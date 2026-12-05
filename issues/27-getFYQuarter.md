## What to do

Return the quarter of the Indian financial year: Apr–Jun = Q1, Jul–Sep = Q2, Oct–Dec = Q3, Jan–Mar = Q4.

## Signature

```ts
export function getFYQuarter(date: Date): "Q1" | "Q2" | "Q3" | "Q4"
```

## Examples

```ts
getFYQuarter(new Date(2026, 3, 15)) // "Q1"
getFYQuarter(new Date(2026, 11, 5)) // "Q3"
getFYQuarter(new Date(2027, 1, 1)) // "Q4"
```

## Files to change

- `src/getFYQuarter.ts`: replace the stub with your implementation
- `tests/getFYQuarter.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Shift the month by 9 (mod 12), then divide by 3.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

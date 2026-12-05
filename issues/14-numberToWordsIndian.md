## What to do

Convert a whole number from 0 to 99,99,99,999 into English words using the Indian system (thousand, lakh, crore). Lowercase, words separated by single spaces, hyphens for 21–99.

## Signature

```ts
export function numberToWordsIndian(n: number): string
```

## Examples

```ts
numberToWordsIndian(0) // "zero"
numberToWordsIndian(123456) // "one lakh twenty-three thousand four hundred fifty-six"
numberToWordsIndian(10000000) // "one crore"
```

## Files to change

- `src/numberToWordsIndian.ts`: replace the stub with your implementation
- `tests/numberToWordsIndian.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Split into crore, lakh, thousand, hundred and the rest, and convert each part with a helper for 0–99.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

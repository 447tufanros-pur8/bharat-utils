## What to do

Replace every Devanagari digit (०-९) with its ASCII digit. Leave all other characters unchanged.

## Signature

```ts
export function fromDevanagariDigits(input: string): string
```

## Examples

```ts
fromDevanagariDigits("२०२६") // "2026"
fromDevanagariDigits("मूल्य ५००") // "मूल्य 500"
```

## Files to change

- `src/fromDevanagariDigits.ts`: replace the stub with your implementation
- `tests/fromDevanagariDigits.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

The range is U+0966 to U+096F.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

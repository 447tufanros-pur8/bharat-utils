## What to do

Replace every ASCII digit 0–9 in the string with its Devanagari digit (०-९). Leave all other characters unchanged.

## Signature

```ts
export function toDevanagariDigits(input: string): string
```

## Examples

```ts
toDevanagariDigits("2026") // "२०२६"
toDevanagariDigits("Year 2026") // "Year २०२६"
```

## Files to change

- `src/toDevanagariDigits.ts`: replace the stub with your implementation
- `tests/toDevanagariDigits.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Devanagari zero is U+0966. `String.fromCharCode(0x0966 + digit)`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

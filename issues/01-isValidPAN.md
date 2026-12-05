## What to do

Return `true` if the string is a validly formatted PAN (Permanent Account Number): 5 uppercase letters, 4 digits, 1 uppercase letter. Trim spaces; treat lowercase input as valid by uppercasing it first.

## Signature

```ts
export function isValidPAN(value: string): boolean
```

## Examples

```ts
isValidPAN("ABCDE1234F") // true
isValidPAN("abcde1234f") // true
isValidPAN("ABCD1234F") // false
isValidPAN("") // false
```

## Files to change

- `src/isValidPAN.ts`: replace the stub with your implementation
- `tests/isValidPAN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[A-Z]{5}[0-9]{4}[A-Z]$/`. Bonus: the 4th letter shows the holder type (P = person, C = company, H, F, A, T, B, L, J, G).

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

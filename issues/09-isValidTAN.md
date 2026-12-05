## What to do

Return `true` for a TAN (Tax Deduction Account Number): 4 letters, 5 digits, 1 letter. Case-insensitive.

## Signature

```ts
export function isValidTAN(value: string): boolean
```

## Examples

```ts
isValidTAN("MUMA12345B") // true
isValidTAN("MUM12345B") // false
```

## Files to change

- `src/isValidTAN.ts`: replace the stub with your implementation
- `tests/isValidTAN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[A-Z]{4}\d{5}[A-Z]$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

## What to do

Return `true` for a 21-character Corporate Identification Number: `L` or `U`, 5 digits (industry), 2 letters (state), 4 digits (year), 3 letters (company type, e.g. PTC, PLC, GOI), 6 digits.

## Signature

```ts
export function isValidCIN(value: string): boolean
```

## Examples

```ts
isValidCIN("U72900MH2020PTC123456") // true
isValidCIN("X72900MH2020PTC123456") // false
```

## Files to change

- `src/isValidCIN.ts`: replace the stub with your implementation
- `tests/isValidCIN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

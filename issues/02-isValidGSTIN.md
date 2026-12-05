## What to do

Return `true` if the string is a valid 15-character GSTIN: 2-digit state code, 10-character PAN, 1 entity character (1-9 or A-Z), the letter `Z`, and a checksum character that must be correct.

## Signature

```ts
export function isValidGSTIN(value: string): boolean
```

## Examples

```ts
isValidGSTIN("27AAPFU0939F1ZV") // true
isValidGSTIN("27AAPFU0939F1ZA") // false (bad checksum)
isValidGSTIN("27AAPFU0939F1") // false
```

## Files to change

- `src/isValidGSTIN.ts`: replace the stub with your implementation
- `tests/isValidGSTIN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Checksum: use the alphabet `0-9A-Z` (values 0–35). For each of the first 14 characters, multiply its value by 1, 2, 1, 2… ; add `Math.floor(p/36) + p % 36` to a sum. Check char = alphabet[(36 - sum % 36) % 36].

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

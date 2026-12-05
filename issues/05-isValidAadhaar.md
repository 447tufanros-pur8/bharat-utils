## What to do

Return `true` if the string is 12 digits (spaces allowed), does not start with 0 or 1, and passes the Verhoeff checksum. **Use only dummy numbers in tests — never a real Aadhaar.**

## Signature

```ts
export function isValidAadhaar(value: string): boolean
```

## Examples

```ts
isValidAadhaar("234567890124") // true (dummy number)
isValidAadhaar("2345 6789 0124") // true
isValidAadhaar("234567890125") // false (bad checksum)
isValidAadhaar("123456789012") // false
```

## Files to change

- `src/isValidAadhaar.ts`: replace the stub with your implementation
- `tests/isValidAadhaar.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Look up the Verhoeff algorithm (Wikipedia has the d, p and inv tables).

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

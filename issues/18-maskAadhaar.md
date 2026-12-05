## What to do

Mask all but the last 4 digits of a 12-digit Aadhaar number, formatted as `XXXX XXXX 1234`. Ignore spaces in the input. Throw an `Error` if the input is not 12 digits.

## Signature

```ts
export function maskAadhaar(value: string): string
```

## Examples

```ts
maskAadhaar("234567890124") // "XXXX XXXX 0124"
maskAadhaar("2345 6789 0124") // "XXXX XXXX 0124"
```

## Files to change

- `src/maskAadhaar.ts`: replace the stub with your implementation
- `tests/maskAadhaar.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Use dummy numbers only in tests.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

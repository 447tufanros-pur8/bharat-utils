## What to do

Format a valid Indian mobile number as `+91 XXXXX XXXXX`. Accept `+91`, `91` or `0` prefixes and spaces or hyphens. Return `null` if the number is not a valid 10-digit mobile starting with 6–9.

## Signature

```ts
export function formatIndianMobile(value: string): string | null
```

## Examples

```ts
formatIndianMobile("9876543210") // "+91 98765 43210"
formatIndianMobile("+91-98765-43210") // "+91 98765 43210"
formatIndianMobile("12345") // null
```

## Files to change

- `src/formatIndianMobile.ts`: replace the stub with your implementation
- `tests/formatIndianMobile.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Do the validation inside this file. Don't import from another stub.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

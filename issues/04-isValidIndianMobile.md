## What to do

Return `true` for a 10-digit Indian mobile number starting with 6, 7, 8 or 9. Allow optional prefixes `+91`, `91` or `0`, and ignore spaces and hyphens.

## Signature

```ts
export function isValidIndianMobile(value: string): boolean
```

## Examples

```ts
isValidIndianMobile("9876543210") // true
isValidIndianMobile("+91 98765-43210") // true
isValidIndianMobile("5876543210") // false
isValidIndianMobile("98765") // false
```

## Files to change

- `src/isValidIndianMobile.ts`: replace the stub with your implementation
- `tests/isValidIndianMobile.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Strip spaces/hyphens first, then remove the prefix, then test `/^[6-9]\d{9}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

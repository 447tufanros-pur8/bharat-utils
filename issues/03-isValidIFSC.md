## What to do

Return `true` for a valid IFSC: 4 letters (bank code), the digit `0`, then 6 letters or digits (branch code). Case-insensitive.

## Signature

```ts
export function isValidIFSC(value: string): boolean
```

## Examples

```ts
isValidIFSC("SBIN0001234") // true
isValidIFSC("HDFC0ABC123") // true
isValidIFSC("SBIN1001234") // false
```

## Files to change

- `src/isValidIFSC.ts`: replace the stub with your implementation
- `tests/isValidIFSC.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[A-Z]{4}0[A-Z0-9]{6}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

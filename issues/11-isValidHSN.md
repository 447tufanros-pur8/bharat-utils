## What to do

Return `true` if the string is an HSN/SAC code of exactly 4, 6 or 8 digits.

## Signature

```ts
export function isValidHSN(value: string): boolean
```

## Examples

```ts
isValidHSN("8471") // true
isValidHSN("847130") // true
isValidHSN("84713010") // true
isValidHSN("84713") // false
```

## Files to change

- `src/isValidHSN.ts`: replace the stub with your implementation
- `tests/isValidHSN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Check digits only, then check the length is 4, 6 or 8.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

## What to do

Return `true` for a UPI ID like `name@bank`: the part before `@` is 2–256 characters (letters, digits, `.`, `_`, `-`); the handle after `@` is 2–64 letters.

## Signature

```ts
export function isValidUPI(value: string): boolean
```

## Examples

```ts
isValidUPI("yogesh@okaxis") // true
isValidUPI("shop.name-1@ybl") // true
isValidUPI("yogesh") // false
isValidUPI("a@b") // false
```

## Files to change

- `src/isValidUPI.ts`: replace the stub with your implementation
- `tests/isValidUPI.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

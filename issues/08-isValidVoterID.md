## What to do

Return `true` for a Voter ID (EPIC number): 3 letters followed by 7 digits. Case-insensitive, trim spaces.

## Signature

```ts
export function isValidVoterID(value: string): boolean
```

## Examples

```ts
isValidVoterID("ABC1234567") // true
isValidVoterID("AB12345678") // false
```

## Files to change

- `src/isValidVoterID.ts`: replace the stub with your implementation
- `tests/isValidVoterID.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Regex: `/^[A-Z]{3}\d{7}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

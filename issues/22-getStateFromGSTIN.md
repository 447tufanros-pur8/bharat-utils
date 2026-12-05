## What to do

Return the state or UT name from the first two digits of a GSTIN (the GST state code). Return `null` for unknown codes. Keep the code→state map inside this file.

## Signature

```ts
export function getStateFromGSTIN(gstin: string): string | null
```

## Examples

```ts
getStateFromGSTIN("27AAPFU0939F1ZV") // "Maharashtra"
getStateFromGSTIN("29AAAAA0000A1Z5") // "Karnataka"
getStateFromGSTIN("07AAAAA0000A1Z5") // "Delhi"
getStateFromGSTIN("00AAAAA0000A1Z5") // null
```

## Files to change

- `src/getStateFromGSTIN.ts`: replace the stub with your implementation
- `tests/getStateFromGSTIN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

The GST state code list is published on the GST portal (codes 01–38, plus 97 and 99).

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

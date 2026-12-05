## What to do

Mask a 10-character PAN so only the last 4 characters show: `ABCDE1234F` → `XXXXXX234F`. Uppercase the output. Throw an `Error` if the input is not 10 characters after trimming.

## Signature

```ts
export function maskPAN(value: string): string
```

## Examples

```ts
maskPAN("ABCDE1234F") // "XXXXXX234F"
maskPAN("abcde1234f") // "XXXXXX234F"
```

## Files to change

- `src/maskPAN.ts`: replace the stub with your implementation
- `tests/maskPAN.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

`"X".repeat(6) + value.slice(-4)`

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

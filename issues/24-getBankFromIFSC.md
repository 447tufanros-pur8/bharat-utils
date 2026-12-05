## What to do

Return the bank name from the first 4 letters of an IFSC. Cover at least the 20 largest banks. Return `null` for unknown prefixes.

## Signature

```ts
export function getBankFromIFSC(ifsc: string): string | null
```

## Examples

```ts
getBankFromIFSC("SBIN0001234") // "State Bank of India"
getBankFromIFSC("HDFC0000001") // "HDFC Bank"
getBankFromIFSC("ICIC0000001") // "ICICI Bank"
getBankFromIFSC("ZZZZ0000001") // null
```

## Files to change

- `src/getBankFromIFSC.ts`: replace the stub with your implementation
- `tests/getBankFromIFSC.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Some prefixes: SBIN, HDFC, ICIC, UTIB (Axis), PUNB (PNB), KKBK (Kotak), BARB (Bank of Baroda), CNRB (Canara).

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

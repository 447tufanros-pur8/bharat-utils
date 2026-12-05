## What to do

Fill the `STATES` array with all 28 states and 8 union territories (36 entries). Each entry: `{ name, code, capital, type }`, where `code` is the 2-letter code (e.g. `MH`) and `type` is `"state"` or `"ut"`.

## Examples

```ts
STATES.length // 36
STATES.find(s => s.code === "MH") // { name: "Maharashtra", code: "MH", capital: "Mumbai", type: "state" }
```

## Files to change

- `src/STATES.ts`: replace the stub with your implementation
- `tests/STATES.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Double-check the list against an official source, such as the Government of India's knowindia portal.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

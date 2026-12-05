## What to do

Return the date as an ISO-8601 string in Indian Standard Time (UTC+05:30), without milliseconds.

## Signature

```ts
export function toIST(date: Date): string
```

## Examples

```ts
toIST(new Date("2026-12-05T11:37:00Z")) // "2026-12-05T17:07:00+05:30"
toIST(new Date("2026-12-31T20:00:00Z")) // "2027-01-01T01:30:00+05:30"
```

## Files to change

- `src/toIST.ts`: replace the stub with your implementation
- `tests/toIST.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Add 5h30m to the UTC time, format with getUTC* methods, then append `+05:30`. Your result shouldn't depend on the computer's timezone.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

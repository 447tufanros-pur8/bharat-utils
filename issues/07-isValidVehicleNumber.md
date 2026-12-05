## What to do

Return `true` for Indian vehicle numbers like `MH12AB1234`: 2-letter state code, 1–2 digit RTO code, 0–3 letters, 4 digits. Ignore spaces and hyphens, case-insensitive. Also accept Bharat (BH) series: `22BH1234AB`.

## Signature

```ts
export function isValidVehicleNumber(value: string): boolean
```

## Examples

```ts
isValidVehicleNumber("MH12AB1234") // true
isValidVehicleNumber("ka-01-mj-5678") // true
isValidVehicleNumber("22BH1234AB") // true
isValidVehicleNumber("M12AB1234") // false
```

## Files to change

- `src/isValidVehicleNumber.ts`: replace the stub with your implementation
- `tests/isValidVehicleNumber.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Normal: `/^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/`. BH series: `/^\d{2}BH\d{4}[A-Z]{1,2}$/`.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

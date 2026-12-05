## What to do

Return the state or UT name from the first 2 letters of a vehicle number (e.g. `MH` → Maharashtra). Case-insensitive. Return `null` for unknown codes and for BH-series numbers.

## Signature

```ts
export function getStateFromVehicleNumber(vehicleNumber: string): string | null
```

## Examples

```ts
getStateFromVehicleNumber("MH12AB1234") // "Maharashtra"
getStateFromVehicleNumber("ka01mj5678") // "Karnataka"
getStateFromVehicleNumber("22BH1234AB") // null
```

## Files to change

- `src/getStateFromVehicleNumber.ts`: replace the stub with your implementation
- `tests/getStateFromVehicleNumber.test.ts`: **create this file** with tests covering the examples above plus a few edge cases

Don't edit `src/index.ts`. The export is already there.

## Done when

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] At least 4 test cases, including invalid inputs

## Hint

Telangana uses both `TS` and `TG`. Keep the map inside this file.

## New here?

Read [CONTRIBUTING.md](https://github.com/Yogeshwaran73/bharat-utils/blob/main/CONTRIBUTING.md). It walks you through fork → code → test → PR in about 10 minutes.
`src/isValidPincode.ts` and `tests/isValidPincode.test.ts` are a complete example you can copy.

Comment **"I'll take this"** below so we can assign it to you. 🙌

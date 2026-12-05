/**
 * Validate GST number including checksum.
 */
export function isValidGSTIN(value: string): boolean {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const pattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

  if (!pattern.test(value)) {
    return false;
  }

  let sum = 0;

  for (let i = 0; i < 14; i++) {
    const digit = chars.indexOf(value[i]);
    const factor = (i % 2) + 1;
    const product = digit * factor;

    sum += Math.floor(product / 36) + (product % 36);
  }

  const checksum = (36 - (sum % 36)) % 36;

  return value[14] === chars[checksum];
}
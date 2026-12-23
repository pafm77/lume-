/**
 * GS1 GTIN validation for retail food barcodes:
 * EAN-8, UPC-E (8), UPC-A (12), EAN-13, GTIN-14.
 */
export function cleanBarcode(raw: string): string {
  return raw.replace(/\D/g, '').trim();
}

export function isValidGtinLength(code: string): boolean {
  return code.length === 8 || code.length === 12 || code.length === 13 || code.length === 14;
}

export function computeGtinCheckDigit(digitsWithoutCheck: string): number {
  let sum = 0;
  const reversed = digitsWithoutCheck.split('').reverse();
  for (let i = 0; i < reversed.length; i += 1) {
    const n = Number(reversed[i]);
    sum += i % 2 === 0 ? n * 3 : n;
  }
  return (10 - (sum % 10)) % 10;
}

export interface BarcodeValidation {
  valid: boolean;
  cleaned: string;
  format: 'EAN-8' | 'UPC-A' | 'EAN-13' | 'GTIN-14' | 'UNKNOWN';
  reason?: 'too_short' | 'invalid_length' | 'invalid_checksum';
}

export function validateBarcode(raw: string): BarcodeValidation {
  const cleaned = cleanBarcode(raw);
  if (cleaned.length < 8) {
    return { valid: false, cleaned, format: 'UNKNOWN', reason: 'too_short' };
  }
  if (!isValidGtinLength(cleaned)) {
    return { valid: false, cleaned, format: 'UNKNOWN', reason: 'invalid_length' };
  }
  const format =
    cleaned.length === 8
      ? 'EAN-8'
      : cleaned.length === 12
        ? 'UPC-A'
        : cleaned.length === 13
          ? 'EAN-13'
          : 'GTIN-14';

  const expected = computeGtinCheckDigit(cleaned.slice(0, -1));
  const actual = Number(cleaned[cleaned.length - 1]);
  if (expected !== actual) {
    return { valid: false, cleaned, format, reason: 'invalid_checksum' };
  }
  return { valid: true, cleaned, format };
}

export function looksLikeBarcodeQuery(query: string): boolean {
  const trimmed = query.trim();
  return /^\d{8,14}$/.test(trimmed);
}

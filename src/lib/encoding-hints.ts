import { base64Decode, base64Encode } from './base64.ts';

export function encodingHints(input: string): string[] {
  if (input.length > 4096) return [];
  const clean = input.replace(/\s+/g, '');
  if (clean.length < 4) return [];

  const hints: string[] = [];
  if (clean.length % 2 === 0 && /^[\da-f]+$/i.test(clean)) {
    hints.push('hex-decode');
  }

  // Require a visible Base64 marker to avoid suggesting ordinary words.
  if (clean.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(clean)) {
    if (/[+/=]/.test(clean) && base64Encode(base64Decode(clean)) === clean) {
      hints.push('base64-decode');
    }
  }

  return hints;
}

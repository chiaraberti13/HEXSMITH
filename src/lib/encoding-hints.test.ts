// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { encodingHints } from './encoding-hints.ts';
import { hexDecode } from './hex.ts';

describe('encoding suggestions', () => {
  it('recognizes hex and canonical padded Base64', () => {
    expect(encodingHints('48 69')).toEqual(['hex-decode']);
    expect(encodingHints('SGk=')).toEqual(['base64-decode']);
  });

  it('ignores ambiguous plain words, invalid padding and large input', () => {
    for (const value of ['test', 'SGm=', 'SGk==', 'ab'.repeat(2049)]) {
      expect(encodingHints(value)).toEqual([]);
    }
  });

  it('rejects hex pairs with only one valid digit', () => {
    expect(() => hexDecode('4x')).toThrow();
  });
});

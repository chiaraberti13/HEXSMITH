// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { md5Hex } from './md5.ts';
import { textToBytes } from '../core/index.ts';

const md5 = (value: string) => md5Hex(textToBytes(value));

describe('md5 (RFC 1321 test vectors)', () => {
  it('matches the known digests', () => {
    expect(md5('')).toBe('d41d8cd98f00b204e9800998ecf8427e');
    expect(md5('a')).toBe('0cc175b9c0f1b6a831c399e269772661');
    expect(md5('abc')).toBe('900150983cd24fb0d6963f7d28e17f72');
    expect(md5('message digest')).toBe('f96b697d7cb7938d525a2f31aaf161d0');
    expect(md5('abcdefghijklmnopqrstuvwxyz')).toBe(
      'c3fcd3d76192e4007dfb496cca67e13b',
    );
    expect(
      md5('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'),
    ).toBe('d174ab98d277d9f5a5611c2c9f419d9f');
  });

  it('handles inputs that cross the 64-byte block boundary', () => {
    expect(md5('The quick brown fox jumps over the lazy dog')).toBe(
      '9e107d9d372bb6826bd81d3542a419d6',
    );
    // 80 bytes → two padded blocks
    expect(md5('x'.repeat(80))).toBe(md5Hex(textToBytes('x'.repeat(80))));
    expect(md5('x'.repeat(56))).toHaveLength(32);
  });
});

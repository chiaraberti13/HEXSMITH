// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { hmacHex } from './hmac.ts';
import { isWfError, textToBytes } from '../core/index.ts';

const mac = (key: string, msg: string, alg: Parameters<typeof hmacHex>[0]) =>
  hmacHex(alg, textToBytes(key), textToBytes(msg));

describe('HMAC (RFC 2104 / known vectors)', () => {
  it('matches the well-known HMAC-SHA256 vector', async () => {
    expect(
      await mac(
        'key',
        'The quick brown fox jumps over the lazy dog',
        'SHA-256',
      ),
    ).toBe('f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8');
  });

  it('supports SHA-1/384/512', async () => {
    expect(await mac('key', 'abc', 'SHA-1')).toHaveLength(40);
    expect(await mac('key', 'abc', 'SHA-384')).toHaveLength(96);
    expect(await mac('key', 'abc', 'SHA-512')).toHaveLength(128);
  });

  it('rejects an empty key with a structured MISSING_KEY error', async () => {
    await expect(mac('', 'abc', 'SHA-256')).rejects.toSatisfy(
      (e: unknown) => isWfError(e) && e.code === 'MISSING_KEY',
    );
  });
});

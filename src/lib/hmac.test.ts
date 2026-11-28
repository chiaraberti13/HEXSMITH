// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { DEFAULT_LIMITS, text } from '../core/index.ts';
import { recipeFromJson } from '../recipes/serialize.ts';
import { hmacSha256Op } from './hmac.ts';

describe('HMAC-SHA-256', () => {
  it('matches the RFC 4231 Jefe vector', async () => {
    expect(
      await hmacSha256Op.run(
        text('what do ya want for nothing?'),
        {
          key: 'Jefe',
        },
        { signal: new AbortController().signal, limits: DEFAULT_LIMITS },
      ),
    ).toEqual(
      text('5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843'),
    );
  });

  it('rejects HMAC when imported as a recipe step', () => {
    const steps = [{ opId: hmacSha256Op.id, params: { key: 'Jefe' } }];
    expect(recipeFromJson(JSON.stringify({ recipeFormat: 2, steps }))).toEqual({
      ok: false,
      reason: 'unknown-op',
    });
  });
});

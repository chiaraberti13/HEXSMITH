// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compareMac } from './hmac-lab.ts';

describe('HMAC lab', () => {
  it('computes real tags and distinguishes message and key changes', async () => {
    for (const index of [0, 1, 2]) {
      const result = await compareMac(index);
      expect(result.reference).toMatch(/^[a-f0-9]{64}$/);
      expect(result.matches).toBe(index === 0);
    }
    await expect(compareMac(3)).rejects.toThrow(RangeError);
  });
});

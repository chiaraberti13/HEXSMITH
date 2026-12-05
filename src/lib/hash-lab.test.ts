// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compareDigest, HASH_VARIANTS } from './hash-lab.ts';

describe('integrity lab', () => {
  it('compares actual SHA-256 digests, including whitespace changes', async () => {
    for (const [index, candidate] of HASH_VARIANTS.entries()) {
      const result = await compareDigest(candidate);
      expect(result.reference).toMatch(/^[a-f0-9]{64}$/);
      expect(result.matches).toBe(index === 0);
    }
  });
});

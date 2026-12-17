import { describe, expect, it } from 'vitest';
import {
  KNOWN_FAMILIES,
  REFERENCES,
  REFERENCE_BY_ID,
  referencesForFamily,
  type ReferenceKind,
} from './references.ts';

const CODE_PATTERN: Record<ReferenceKind, RegExp> = {
  rfc: /^RFC \d+(bis)?$/,
  cwe: /^CWE-\d+$/,
  owasp: /^A\d{2}:2025$/,
  'owasp-api': /^API\d:2023$/,
  spec: /\S/,
};

describe('standards reference registry (QA-FORM-04)', () => {
  it('uses unique ids and unique codes', () => {
    const ids = REFERENCES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    const codes = REFERENCES.map((r) => r.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('formats every code according to its kind', () => {
    for (const ref of REFERENCES) {
      expect(CODE_PATTERN[ref.kind].test(ref.code), ref.code).toBe(true);
    }
  });

  it('gives every reference a non-empty title and claim', () => {
    for (const ref of REFERENCES) {
      expect(ref.title.trim().length, ref.id).toBeGreaterThan(0);
      expect(ref.claim.trim().length, ref.id).toBeGreaterThan(0);
    }
  });

  it('ties every reference to at least one known family', () => {
    for (const ref of REFERENCES) {
      expect(ref.families.length, ref.id).toBeGreaterThan(0);
      for (const family of ref.families) {
        expect(KNOWN_FAMILIES.has(family), `${ref.id} → ${family}`).toBe(true);
      }
    }
  });

  it('gives every reference an https URL', () => {
    for (const ref of REFERENCES) {
      expect(ref.url, ref.id).toMatch(/^https:\/\//);
    }
  });

  it('records a verification state: network-verified XOR blocked', () => {
    for (const ref of REFERENCES) {
      const verified = typeof ref.verifiedOn === 'string';
      const blocked = ref.verificationBlocked === true;
      // Exactly one of the two must hold.
      expect(verified !== blocked, ref.id).toBe(true);
      if (verified) {
        expect(ref.verifiedOn, ref.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it('verifies every reference, including the OWASP Top 10 (migrated to 2025)', () => {
    // owasp.org is bot-walled, but the same content is published on the official
    // OWASP GitHub source, where every citation was confirmed. The Top 10 2021
    // edition is superseded, so its four chapters were migrated to the 2025
    // edition; no reference remains blocked.
    const blocked = REFERENCES.filter((r) => r.verificationBlocked);
    expect(blocked.map((r) => r.id)).toEqual([]);
    for (const ref of REFERENCES) {
      if (ref.kind !== 'owasp') continue;
      expect(ref.code, ref.id).toMatch(/^A\d{2}:2025$/);
      expect(ref.url, ref.id).toMatch(
        /^https:\/\/owasp\.org\/Top10\/2025\/A\d{2}_2025-/,
      );
      expect(typeof ref.verifiedOn, ref.id).toBe('string');
    }
  });

  it('points each CWE URL at its own definition number', () => {
    for (const ref of REFERENCES) {
      if (ref.kind !== 'cwe') continue;
      const n = ref.code.replace('CWE-', '');
      expect(ref.url, ref.id).toBe(
        `https://cwe.mitre.org/data/definitions/${n}.html`,
      );
    }
  });

  it('resolves references by id and by family', () => {
    for (const ref of REFERENCES) {
      expect(REFERENCE_BY_ID.get(ref.id)).toBe(ref);
    }
    expect(referencesForFamily('cors').map((r) => r.code)).toContain('CWE-942');
    expect(referencesForFamily('encoding').length).toBeGreaterThan(0);
  });
});

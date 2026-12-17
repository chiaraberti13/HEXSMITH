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
  owasp: /^A\d{2}:2021$/,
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

  it('leaves exactly the OWASP Top 10 2021 entries unverified (site bot wall)', () => {
    const blocked = REFERENCES.filter((r) => r.verificationBlocked).map(
      (r) => r.id,
    );
    // owasp.org is bot-walled; the four Top 10 2021 chapters cannot be verified
    // (the repo no longer serves 2021 sources). API1:2023 was confirmed on the
    // official OWASP GitHub source, so it is not blocked.
    expect(blocked.sort()).toEqual(
      ['owasp-a01', 'owasp-a02', 'owasp-a03', 'owasp-a05'].sort(),
    );
    // Every blocked entry is an OWASP Top 10 reference.
    for (const ref of REFERENCES) {
      if (ref.verificationBlocked) expect(ref.kind, ref.id).toBe('owasp');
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

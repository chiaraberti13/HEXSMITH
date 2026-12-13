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

  it('does not register URLs (network verification deferred to EV-07)', () => {
    for (const ref of REFERENCES) {
      expect(JSON.stringify(ref)).not.toMatch(/https?:\/\//);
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

// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  ALL_SIMULATION_CASES,
  SIMULATIONS,
  SIM_DIFFICULTIES,
  SIM_VERDICTS,
} from './simulations.ts';
import { OPERATION_BY_ID } from './operations.ts';
import { catalogKeys } from '../i18n/index.ts';

const CASE_FIELDS = [
  'title',
  'observe',
  'meaning',
  'cannot',
  'action',
] as const;
const itKeys = new Set(catalogKeys('it'));
const enKeys = new Set(catalogKeys('en'));

// Un IPv4 letterale è ammesso solo nei blocchi di documentazione RFC 5737.
const IPV4 = /\b\d{1,3}(?:\.\d{1,3}){3}\b/;
const RFC5737 = /^(192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)/;
// Domini con TLD reali comuni non sono ammessi nei dati sintetici (.example sì).
const REAL_TLD = /\b[a-z0-9-]+\.(com|net|org|io|dev|co|gov|edu|it|info)\b/i;

describe('simulation catalogue', () => {
  it('has scenarios and a consistent flattened case list', () => {
    expect(SIMULATIONS.length).toBeGreaterThanOrEqual(4);
    expect(ALL_SIMULATION_CASES).toHaveLength(
      SIMULATIONS.reduce((n, s) => n + s.cases.length, 0),
    );
  });

  it('gives every case a unique id and a known difficulty/verdict', () => {
    const ids = new Set<string>();
    for (const c of ALL_SIMULATION_CASES) {
      expect(ids.has(c.id), `duplicate id ${c.id}`).toBe(false);
      ids.add(c.id);
      expect(SIM_DIFFICULTIES).toContain(c.difficulty);
      expect(SIM_VERDICTS).toContain(c.verdict);
    }
  });

  it('covers correct, dangerous and ambiguous in every scenario', () => {
    for (const scenario of SIMULATIONS) {
      const verdicts = new Set(scenario.cases.map((c) => c.verdict));
      for (const v of SIM_VERDICTS) {
        expect(verdicts.has(v), `${scenario.id} missing verdict ${v}`).toBe(
          true,
        );
      }
    }
  });

  it('runs only real catalogue operations', () => {
    for (const c of ALL_SIMULATION_CASES) {
      expect(OPERATION_BY_ID.has(c.opId), `unknown op ${c.opId}`).toBe(true);
    }
  });

  it('uses only synthetic data in case inputs', () => {
    for (const c of ALL_SIMULATION_CASES) {
      const ipMatch = c.input.match(IPV4);
      if (ipMatch) expect(ipMatch[0]).toMatch(RFC5737);
      expect(c.input, `real-looking domain in ${c.id}`).not.toMatch(REAL_TLD);
    }
  });

  it('provides scenario and case texts in both IT and EN', () => {
    for (const scenario of SIMULATIONS) {
      for (const suffix of ['label', 'intro']) {
        const key = `${scenario.i18nBase}.${suffix}`;
        expect(itKeys.has(key), `missing IT ${key}`).toBe(true);
        expect(enKeys.has(key), `missing EN ${key}`).toBe(true);
      }
      for (const c of scenario.cases) {
        for (const field of CASE_FIELDS) {
          const key = `${c.i18nBase}.${field}`;
          expect(itKeys.has(key), `missing IT ${key}`).toBe(true);
          expect(enKeys.has(key), `missing EN ${key}`).toBe(true);
        }
      }
    }
  });
});

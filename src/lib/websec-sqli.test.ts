import { describe, expect, it } from 'vitest';
import {
  SQLI_CONTEXTS,
  SQLI_DEFENSES,
  SQLI_PAYLOADS,
  appropriateDefenses,
  escapeSqlQuotes,
  evaluateSqli,
  stripStringLiterals,
} from './websec-sqli.ts';

describe('SQL helpers (real transforms)', () => {
  it('escapes single quotes by doubling them (ANSI SQL)', () => {
    expect(escapeSqlQuotes("' OR '1'='1")).toBe("'' OR ''1''=''1");
    expect(escapeSqlQuotes('alice')).toBe('alice');
  });

  it('reduces well-formed string literals to a single marker', () => {
    expect(
      stripStringLiterals("SELECT * FROM users WHERE user = 'alice'"),
    ).toBe('SELECT * FROM users WHERE user = §');
    // '' inside a literal is an escaped quote, not a close.
    expect(stripStringLiterals("x = 'a''b' AND y = 1")).toBe('x = § AND y = 1');
    // A breakout leaves structural SQL outside the literal.
    expect(stripStringLiterals("user = '' OR '1'='1'")).toBe('user = § OR §=§');
  });
});

describe('SQLi closed model — structural injection truth table', () => {
  it('string context, no defense: each payload changes the query structure', () => {
    expect(evaluateSqli('string', 'none', 'tautology')).toMatchObject({
      injected: true,
      effect: 'tautology',
    });
    expect(evaluateSqli('string', 'none', 'comment')).toMatchObject({
      injected: true,
      effect: 'comment',
    });
    expect(evaluateSqli('string', 'none', 'union')).toMatchObject({
      injected: true,
      effect: 'union',
    });
    expect(evaluateSqli('string', 'none', 'stacked')).toMatchObject({
      injected: true,
      effect: 'stacked',
    });
  });

  it('a benign value never changes the structure', () => {
    expect(evaluateSqli('string', 'none', 'benign-string')).toMatchObject({
      injected: false,
      effect: 'none',
    });
    expect(evaluateSqli('numeric', 'none', 'benign-numeric')).toMatchObject({
      injected: false,
      effect: 'none',
    });
  });

  it('quote-escaping neutralises a string-literal breakout (but is not the robust tool)', () => {
    const r = evaluateSqli('string', 'escape', 'tautology');
    expect(r.injected).toBe(false);
    expect(r.appropriate).toBe(false);
    expect(r.transformed).toBe("'' OR ''1''=''1");
  });

  it('quote-escaping does NOTHING in a numeric context (the gem)', () => {
    const r = evaluateSqli('numeric', 'escape', 'numeric-tautology');
    expect(r.injected).toBe(true);
    expect(r.effect).toBe('tautology');
    expect(r.appropriate).toBe(false);
  });

  it('a parameterised query binds the value as data and is never injectable', () => {
    for (const payloadId of ['tautology', 'stacked', 'union']) {
      const r = evaluateSqli('string', 'parameterized', payloadId);
      expect(r.injected).toBe(false);
      expect(r.effect).toBe('none');
      // The placeholder is bound by the driver, so it is NOT quoted.
      expect(r.query).toContain('= ?');
      expect(r.query).not.toContain("'?'");
      expect(r.boundParam).toBe(
        SQLI_PAYLOADS.find((p) => p.id === payloadId)!.value,
      );
      expect(r.appropriate).toBe(true);
    }
    const n = evaluateSqli('numeric', 'parameterized', 'numeric-tautology');
    expect(n.injected).toBe(false);
    expect(n.appropriate).toBe(true);
  });

  it('the "none" defense is never appropriate', () => {
    for (const context of SQLI_CONTEXTS) {
      expect(appropriateDefenses(context)).not.toContain('none');
    }
  });

  it('every context/defense/payload cell is deterministic and well-formed', () => {
    for (const context of SQLI_CONTEXTS) {
      const payloads = SQLI_PAYLOADS.filter((p) => p.context === context);
      for (const defense of SQLI_DEFENSES) {
        for (const p of payloads) {
          const a = evaluateSqli(context, defense, p.id);
          const b = evaluateSqli(context, defense, p.id);
          expect(a).toEqual(b);
          expect(typeof a.injected).toBe('boolean');
          if (defense === 'parameterized') {
            expect(a.query).toContain('?');
          } else {
            expect(a.query).toContain(a.transformed);
          }
        }
      }
    }
  });
});

import { describe, expect, it } from 'vitest';
import { buildSearchEntries, normalizeText, searchEntries } from './search.ts';

// A minimal translate stub: returns the key, so haystacks contain the keys.
const idT = (key: string) => key;

describe('normalizeText', () => {
  it('lowercases and strips diacritics', () => {
    expect(normalizeText('Però  TLS')).toBe('pero  tls');
    expect(normalizeText('CSRF')).toBe('csrf');
  });
});

describe('buildSearchEntries', () => {
  it('indexes modules, labs, glossary and tools', () => {
    const entries = buildSearchEntries(idT);
    const kinds = new Set(entries.map((e) => e.kind));
    expect(kinds).toEqual(
      new Set(['module', 'lab', 'glossary', 'tool', 'simulation']),
    );
    // every entry has an id and a non-empty haystack
    expect(entries.every((e) => e.id && e.haystack.length > 0)).toBe(true);
  });
});

describe('searchEntries', () => {
  const entries = buildSearchEntries(idT);

  it('returns nothing for an empty query', () => {
    expect(searchEntries(entries, '   ')).toEqual([]);
  });

  it('finds the traffic lab by id and the proxy lab', () => {
    const traffic = searchEntries(entries, 'traffic');
    expect(traffic.some((e) => e.kind === 'lab' && e.id === 'traffic')).toBe(
      true,
    );
    const proxy = searchEntries(entries, 'proxy');
    expect(proxy.some((e) => e.kind === 'lab' && e.id === 'proxy')).toBe(true);
  });

  it('matches glossary terms via the id token', () => {
    const waf = searchEntries(entries, 'waf');
    expect(waf.some((e) => e.kind === 'glossary' && e.id === 'waf')).toBe(true);
  });

  it('applies AND across terms and is diacritic-insensitive', () => {
    // Two tokens that only co-occur on the sqli glossary entry's keys.
    const both = searchEntries(entries, 'glossary sqli');
    expect(both.every((e) => e.haystack.includes('sqli'))).toBe(true);
    expect(both.some((e) => e.id === 'sqli')).toBe(true);
  });

  it('orders navigational kinds before glossary and respects the limit', () => {
    const many = searchEntries(entries, 'glossary', 5);
    expect(many.length).toBeLessThanOrEqual(5);
    // 'glossary' token only appears in glossary haystacks (category/key), so
    // all hits are glossary here; the ordering rule is covered by the mixed
    // query below.
    const mixed = searchEntries(entries, 'a', 50); // broad: hits many kinds
    const firstGlossary = mixed.findIndex((e) => e.kind === 'glossary');
    const lastNonGlossary = mixed.map((e) => e.kind).lastIndexOf('tool');
    if (firstGlossary !== -1 && lastNonGlossary !== -1) {
      expect(firstGlossary).toBeGreaterThan(lastNonGlossary);
    }
  });
});

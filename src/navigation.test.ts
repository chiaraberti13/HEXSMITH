import { describe, expect, it } from 'vitest';
import {
  ROUTE_ALIASES,
  SECTIONS,
  formatRoute,
  parseRoute,
  validItems,
} from './navigation.ts';
import { recipeHash } from './recipes/serialize.ts';
import { emptyRecipe } from './recipes/types.ts';

describe('navigation routes', () => {
  it('opens the overview for an empty or unknown fragment', () => {
    expect(parseRoute('')).toEqual({ section: 'overview' });
    expect(parseRoute('#')).toEqual({ section: 'overview' });
    expect(parseRoute('#/nowhere')).toEqual({ section: 'overview' });
    expect(parseRoute('#/%E0%A4%A')).toEqual({ section: 'overview' });
  });

  it('round-trips every section and every valid item', () => {
    for (const section of SECTIONS) {
      const route = { section };
      expect(parseRoute(formatRoute(route))).toEqual(route);
      for (const item of validItems(section) ?? []) {
        const withItem = { section, item };
        expect(parseRoute(formatRoute(withItem))).toEqual(withItem);
      }
    }
  });

  it('drops an unknown item but keeps the section', () => {
    expect(parseRoute('#/guide/does-not-exist')).toEqual({ section: 'guide' });
    expect(parseRoute('#/overview/cookie')).toEqual({ section: 'overview' });
  });

  it('keeps every legacy tab id working through ROUTE_ALIASES', () => {
    const legacy = [
      'transform',
      'compose',
      'context',
      'payloads',
      'playground',
      'regex',
      'simulations',
      'study',
    ];
    expect(Object.keys(ROUTE_ALIASES).sort()).toEqual([...legacy].sort());
    for (const id of legacy) {
      const alias = ROUTE_ALIASES[id]!;
      expect(parseRoute(`#${id}`)).toEqual(alias);
      expect(parseRoute(`#/${id}`)).toEqual(alias);
      // the alias target must itself be a valid canonical route
      expect(parseRoute(formatRoute(alias))).toEqual(alias);
    }
  });

  it('opens the composer for a shared recipe link', () => {
    const hash = recipeHash(emptyRecipe());
    expect(parseRoute(hash)).toEqual({ section: 'tools', item: 'compose' });
  });
});

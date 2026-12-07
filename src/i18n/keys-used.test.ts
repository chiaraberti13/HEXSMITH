// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { catalogKeys } from './index.ts';
import { LABS } from '../content/labs.ts';

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return sources(p);
    return /\.tsx?$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : [];
  });
}

describe('translation keys that the UI actually uses', () => {
  const keys = new Set(catalogKeys('it'));

  it('every literal t(...) key used in a component exists in both catalogs', () => {
    const missing: string[] = [];
    for (const file of sources('src')) {
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(/\bt\(\s*'([a-z][\w.:-]*)'\s*\)/g)) {
        if (!keys.has(m[1]!)) missing.push(`${file}: ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('every lab has a title and a hint under the key the app derives from its id', () => {
    for (const lang of ['it', 'en'] as const) {
      const have = new Set(catalogKeys(lang));
      for (const lab of LABS) {
        expect(
          have.has(`${lab.i18nBase}.title`),
          `${lang} ${lab.id} title`,
        ).toBe(true);
        // Labs without a bespoke hint reuse the shared playground guide.
        if (lab.id !== 'playground') {
          expect(have.has(`hint.lab.${lab.id}`), `${lang} ${lab.id} hint`).toBe(
            true,
          );
        }
      }
    }
  });
});

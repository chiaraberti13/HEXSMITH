import { describe, expect, it } from 'vitest';
import { ASSESSMENT_ITEMS, ASSESSMENT_OPTIONS } from './assessment.ts';
import { GLOSSARY, GLOSSARY_BY_ID } from './glossary.ts';
import { LABS, LAB_BY_ID } from './labs.ts';
import { SIMULATION_BY_ID } from './simulations.ts';
import { STUDY_BY_ID, STUDY_MODULES } from './study.ts';
import { OPERATION_BY_ID } from './operations.ts';
import { SECTIONS, TOOL_TABS } from '../navigation.ts';
import { translate, type Lang } from '../i18n/index.ts';

const LANGS: Lang[] = ['it', 'en'];
const has = (lang: Lang, key: string) => {
  const value = translate(lang, key);
  return value !== key && value.trim().length > 0;
};

describe('learning catalog integrity', () => {
  it('uses unique ids in every catalogue', () => {
    for (const ids of [
      STUDY_MODULES.map((m) => m.id),
      LABS.map((l) => l.id),
      ASSESSMENT_ITEMS.map((i) => i.id),
      GLOSSARY.map((g) => g.id),
    ]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('resolves every reference of a study module', () => {
    for (const module of STUDY_MODULES) {
      expect(SIMULATION_BY_ID.has(module.simulationId), module.id).toBe(true);
      for (const id of module.toolIds)
        expect(OPERATION_BY_ID.has(id), `${module.id}:${id}`).toBe(true);
      for (const id of module.glossary)
        expect(GLOSSARY_BY_ID.has(id), `${module.id}:${id}`).toBe(true);
      for (const id of module.labIds)
        expect(LAB_BY_ID.has(id), `${module.id}:${id}`).toBe(true);
    }
  });

  it('links modules and labs in both directions', () => {
    for (const module of STUDY_MODULES) {
      for (const labId of module.labIds) {
        expect(LAB_BY_ID.get(labId)?.moduleId, labId).toBe(module.id);
      }
    }
    for (const lab of LABS) {
      if (!lab.moduleId) continue;
      expect(STUDY_BY_ID.get(lab.moduleId)?.labIds, lab.id).toContain(lab.id);
      for (const id of lab.glossary) expect(GLOSSARY_BY_ID.has(id)).toBe(true);
      for (const id of lab.toolIds) expect(OPERATION_BY_ID.has(id)).toBe(true);
    }
  });

  it('gives every module at least one assessment exercise and no orphans', () => {
    for (const module of STUDY_MODULES) {
      expect(
        ASSESSMENT_ITEMS.some((item) => item.moduleId === module.id),
        module.id,
      ).toBe(true);
    }
    for (const item of ASSESSMENT_ITEMS) {
      expect(STUDY_BY_ID.has(item.moduleId), item.id).toBe(true);
      expect(item.correct).toBeGreaterThanOrEqual(0);
      expect(item.correct).toBeLessThan(ASSESSMENT_OPTIONS);
      for (const id of item.glossary) expect(GLOSSARY_BY_ID.has(id)).toBe(true);
    }
  });

  it('covers both levels and the "insufficient data" case in the assessment', () => {
    const kinds = new Set(ASSESSMENT_ITEMS.map((i) => i.kind));
    expect(kinds.has('uncertainty')).toBe(true);
    expect(new Set(ASSESSMENT_ITEMS.map((i) => i.level)).size).toBe(2);
  });

  it('has question, options and an explanation for every option, in both languages', () => {
    for (const lang of LANGS) {
      for (const item of ASSESSMENT_ITEMS) {
        expect(has(lang, `assess.${item.id}.q`), `${lang} ${item.id}.q`).toBe(
          true,
        );
        for (let n = 0; n < ASSESSMENT_OPTIONS; n += 1) {
          expect(
            has(lang, `assess.${item.id}.o${n}`),
            `${lang} ${item.id}.o${n}`,
          ).toBe(true);
          expect(
            has(lang, `assess.${item.id}.w${n}`),
            `${lang} ${item.id}.w${n}`,
          ).toBe(true);
        }
      }
    }
  });

  it('starts every exercise from a readable artifact, not a bare concept (QA-FORM-03)', () => {
    for (const item of ASSESSMENT_ITEMS)
      expect(item.kind, item.id).not.toBe('concept');
  });

  it('keeps the exercises free of positional and length cues (QA-FORM-01)', () => {
    expect(ASSESSMENT_OPTIONS).toBe(4);
    const positions = new Array<number>(ASSESSMENT_OPTIONS).fill(0);
    for (const item of ASSESSMENT_ITEMS)
      positions[item.correct] = (positions[item.correct] ?? 0) + 1;
    // Balanced answer positions: no slot holds more than 30% of the exercises.
    for (const count of positions)
      expect(count / ASSESSMENT_ITEMS.length).toBeLessThanOrEqual(0.3);
    expect(Math.min(...positions)).toBeGreaterThanOrEqual(3);

    for (const lang of LANGS) {
      let longest = 0;
      let shortest = 0;
      for (const item of ASSESSMENT_ITEMS) {
        const lengths = Array.from(
          { length: ASSESSMENT_OPTIONS },
          (_, n) => translate(lang, `assess.${item.id}.o${n}`).length,
        );
        const own = lengths[item.correct] ?? 0;
        const rest = lengths.filter((_, n) => n !== item.correct);
        if (own > Math.max(...rest)) longest += 1;
        if (own < Math.min(...rest)) shortest += 1;
        // Distinct options: no duplicated texts inside one exercise.
        expect(
          new Set(
            lengths.map((_, n) => translate(lang, `assess.${item.id}.o${n}`)),
          ).size,
        ).toBe(ASSESSMENT_OPTIONS);
      }
      // A random answer is the unique longest 25% of the time; allow up to 35%.
      expect(
        longest / ASSESSMENT_ITEMS.length,
        `${lang} longest`,
      ).toBeLessThanOrEqual(0.35);
      expect(
        shortest / ASSESSMENT_ITEMS.length,
        `${lang} shortest`,
      ).toBeLessThanOrEqual(0.35);
    }
  });

  it('localises sections, tools, labs, glossary terms and categories', () => {
    for (const lang of LANGS) {
      for (const section of SECTIONS)
        expect(has(lang, `section.${section}`)).toBe(true);
      for (const tool of TOOL_TABS) expect(has(lang, `tab.${tool}`)).toBe(true);
      for (const lab of LABS)
        expect(has(lang, `${lab.i18nBase}.title`)).toBe(true);
      for (const term of GLOSSARY) {
        expect(has(lang, `${term.i18nBase}.term`), term.id).toBe(true);
        expect(has(lang, `${term.i18nBase}.def`), term.id).toBe(true);
        expect(has(lang, `glossary.cat.${term.category}`)).toBe(true);
      }
    }
  });
});

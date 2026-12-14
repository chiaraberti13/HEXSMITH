// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  STUDY_MODULES,
  STUDY_BY_SIMULATION,
  STUDY_BASE_SECTIONS,
  STUDY_ADV_SECTIONS,
  STUDY_CHECKLIST_SECTIONS,
} from './study.ts';
import { GLOSSARY, GLOSSARY_BY_ID } from './glossary.ts';
import { LABS } from './labs.ts';
import { SIMULATIONS, SIMULATION_BY_ID } from './simulations.ts';
import { OPERATION_BY_ID } from './operations.ts';
import { catalogKeys } from '../i18n/index.ts';
import { studyIt, studyEn } from '../i18n/study.ts';

const itKeys = new Set(catalogKeys('it'));
const enKeys = new Set(catalogKeys('en'));

const hasBoth = (key: string) => itKeys.has(key) && enKeys.has(key);

// Un IPv4 letterale è ammesso solo nei blocchi RFC 5737; niente TLD reali comuni.
const IPV4 = /\b\d{1,3}(?:\.\d{1,3}){3}\b/g;
const RFC5737 = /^(192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)/;
const REAL_TLD = /\b[a-z0-9-]+\.(com|net|org|io|dev|co|gov|edu|it|info)\b/i;

const CHROME_KEYS = [
  'tab.study',
  'guide.study',
  'study.intro',
  'study.module',
  'study.level',
  'study.level.base',
  'study.level.advanced',
  'study.checklist',
  'study.tools',
  'study.glossary',
  'study.glossary.intro',
  'study.related',
  'study.openSim',
  'study.close',
  'study.standardsNote',
  'sim.openStudy',
];

describe('study guide catalogue', () => {
  it('has modules with unique ids', () => {
    expect(STUDY_MODULES.length).toBeGreaterThanOrEqual(4);
    const ids = new Set<string>();
    for (const m of STUDY_MODULES) {
      expect(ids.has(m.id), `duplicate module ${m.id}`).toBe(false);
      ids.add(m.id);
    }
  });

  it('links every module to a real simulation, bidirectionally', () => {
    for (const m of STUDY_MODULES) {
      expect(
        SIMULATION_BY_ID.has(m.simulationId),
        `module ${m.id} → unknown simulation ${m.simulationId}`,
      ).toBe(true);
    }
    for (const scenario of SIMULATIONS) {
      expect(
        STUDY_BY_SIMULATION.has(scenario.id),
        `simulation ${scenario.id} has no study module`,
      ).toBe(true);
    }
  });

  it('references only real catalogue operations', () => {
    for (const m of STUDY_MODULES) {
      for (const toolId of m.toolIds) {
        expect(OPERATION_BY_ID.has(toolId), `unknown tool ${toolId}`).toBe(
          true,
        );
      }
    }
  });

  it('references glossary terms that exist, and every term is used', () => {
    const ids = new Set<string>();
    for (const term of GLOSSARY) {
      expect(ids.has(term.id), `duplicate glossary ${term.id}`).toBe(false);
      ids.add(term.id);
    }
    // Una voce è "usata" se referenziata da un modulo di studio o da un
    // laboratorio: entrambe le superfici collegano il glossario (chip nei
    // moduli, pulsanti "correlati" nella pagina Glossario).
    const used = new Set<string>();
    for (const m of STUDY_MODULES) {
      for (const g of m.glossary) {
        expect(
          GLOSSARY_BY_ID.has(g),
          `module ${m.id} → unknown term ${g}`,
        ).toBe(true);
        used.add(g);
      }
    }
    for (const lab of LABS) {
      for (const g of lab.glossary) {
        expect(GLOSSARY_BY_ID.has(g), `lab ${lab.id} → unknown term ${g}`).toBe(
          true,
        );
        used.add(g);
      }
    }
    for (const term of GLOSSARY) {
      expect(used.has(term.id), `glossary term ${term.id} is never used`).toBe(
        true,
      );
    }
  });

  it('provides all module and glossary texts in both IT and EN', () => {
    for (const m of STUDY_MODULES) {
      for (const suffix of ['title', 'summary']) {
        expect(hasBoth(`${m.i18nBase}.${suffix}`), `${m.id}.${suffix}`).toBe(
          true,
        );
      }
      for (const s of STUDY_BASE_SECTIONS) {
        expect(hasBoth(`${m.i18nBase}.base.${s}`), `${m.id}.base.${s}`).toBe(
          true,
        );
      }
      for (const s of STUDY_ADV_SECTIONS) {
        expect(
          hasBoth(`${m.i18nBase}.advanced.${s}`),
          `${m.id}.advanced.${s}`,
        ).toBe(true);
      }
      for (const s of STUDY_CHECKLIST_SECTIONS) {
        expect(
          hasBoth(`${m.i18nBase}.checklist.${s}`),
          `${m.id}.checklist.${s}`,
        ).toBe(true);
      }
    }
    for (const term of GLOSSARY) {
      expect(hasBoth(`${term.i18nBase}.term`), `${term.id}.term`).toBe(true);
      expect(hasBoth(`${term.i18nBase}.def`), `${term.id}.def`).toBe(true);
    }
  });

  it('provides the study-guide chrome strings in both languages', () => {
    for (const key of CHROME_KEYS) {
      expect(hasBoth(key), `missing chrome ${key}`).toBe(true);
    }
  });

  it('uses only synthetic data in study/glossary content', () => {
    for (const catalog of [studyIt, studyEn]) {
      for (const [key, value] of Object.entries(catalog)) {
        for (const ip of value.match(IPV4) ?? []) {
          expect(ip, `non-reserved IP in ${key}`).toMatch(RFC5737);
        }
        expect(value, `real-looking domain in ${key}`).not.toMatch(REAL_TLD);
      }
    }
  });
});

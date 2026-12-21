import { RECIPE_HASH_KEY } from './recipes/serialize.ts';
import { SIMULATIONS } from './content/simulations.ts';
import { STUDY_MODULES } from './content/study.ts';
import { GLOSSARY } from './content/glossary.ts';
import { LABS } from './content/labs.ts';

/**
 * Navigazione a sette macrosezioni (vedi docs/LEARNING_MODEL.md). La rotta vive nel
 * fragment dell'URL (`#/<sezione>[/<elemento>]`), quindi deep link, ricarica e
 * Indietro/Avanti funzionano senza router esterno e senza richieste di rete.
 */
export const SECTIONS = [
  'overview',
  'guide',
  'practice',
  'tools',
  'labs',
  'simulations',
  'glossary',
  'assessment',
] as const;
export type Section = (typeof SECTIONS)[number];

/** Strumenti operativi originali, raggruppati nella sezione Strumenti. */
export const TOOL_TABS = [
  'transform',
  'compose',
  'context',
  'payloads',
  'regex',
] as const;
export const PRACTICE_CATEGORIES = ['tools', 'labs', 'simulations'] as const;
export type PracticeCategory = (typeof PRACTICE_CATEGORIES)[number];

export type ToolTab = (typeof TOOL_TABS)[number];

export interface Route {
  section: Section;
  /** Elemento della sezione (modulo, strumento, laboratorio, scenario, termine). */
  item?: string;
}

/**
 * Schede e rotte preesistenti → nuova destinazione. Tabella unica, coperta da test:
 * nessun percorso storico deve smettere di funzionare.
 */
export const ROUTE_ALIASES: Readonly<Record<string, Route>> = {
  transform: { section: 'tools', item: 'transform' },
  compose: { section: 'tools', item: 'compose' },
  context: { section: 'tools', item: 'context' },
  payloads: { section: 'tools', item: 'payloads' },
  regex: { section: 'tools', item: 'regex' },
  playground: { section: 'labs', item: 'playground' },
  simulations: { section: 'simulations' },
  study: { section: 'guide' },
};

const SECTION_SET: ReadonlySet<string> = new Set(SECTIONS);

/** Elementi validi per sezione (null = la sezione non ha elementi). */
export function validItems(section: Section): readonly string[] | null {
  switch (section) {
    case 'guide':
    case 'assessment':
      return STUDY_MODULES.map((module) => module.id);
    case 'practice':
      return PRACTICE_CATEGORIES;
    case 'tools':
      return TOOL_TABS;
    case 'labs':
      return LABS.map((lab) => lab.id);
    case 'simulations':
      return SIMULATIONS.map((scenario) => scenario.id);
    case 'glossary':
      return GLOSSARY.map((term) => term.id);
    default:
      return null;
  }
}

function normalize(route: Route): Route {
  const items = validItems(route.section);
  if (!items || !route.item || !items.includes(route.item)) {
    return { section: route.section };
  }
  return route;
}

/** Interpreta un fragment (`#/tools/regex`, `#regex`, `#recipe=…`). Mai lancia. */
export function parseRoute(hash: string): Route {
  const clean = (hash.startsWith('#') ? hash.slice(1) : hash).trim();
  if (!clean) return { section: 'overview' };
  // Link di condivisione di una ricetta: apre il compositore.
  if (new URLSearchParams(clean).has(RECIPE_HASH_KEY)) {
    return { section: 'tools', item: 'compose' };
  }
  const [first = '', second] = clean.replace(/^\//, '').split('/');
  const head = decodeSegment(first);
  if (SECTION_SET.has(head)) {
    return normalize({
      section: head as Section,
      ...(second ? { item: decodeSegment(second) } : {}),
    });
  }
  const alias = ROUTE_ALIASES[head];
  return alias ? { ...alias } : { section: 'overview' };
}

function decodeSegment(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return '';
  }
}

/** Fragment canonico di una rotta. */
export function formatRoute(route: Route): string {
  const base = `#/${route.section}`;
  return route.item ? `${base}/${encodeURIComponent(route.item)}` : base;
}

export function sameRoute(a: Route, b: Route): boolean {
  return a.section === b.section && (a.item ?? '') === (b.item ?? '');
}

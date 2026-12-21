/**
 * Global catalog search — pure, local, deterministic (EV-05).
 *
 * Builds a flat, searchable index over the content catalogs (study modules,
 * labs, glossary terms, tools) from their translated titles and text, and
 * filters it by a diacritic-insensitive substring query. No network, no index
 * persistence: the index is derived on demand from the in-memory catalogs.
 */
import { STUDY_MODULES } from '../content/study.ts';
import { LABS } from '../content/labs.ts';
import { SIMULATIONS } from '../content/simulations.ts';
import { GLOSSARY } from '../content/glossary.ts';
import { TOOL_TABS } from '../navigation.ts';

export type SearchKind = 'module' | 'lab' | 'glossary' | 'tool' | 'simulation';

export interface SearchEntry {
  kind: SearchKind;
  /** Item id, used to build the navigation route. */
  id: string;
  /** Display label (translated). */
  label: string;
  /** Lowercased, diacritic-stripped text the query is matched against. */
  haystack: string;
}

/** Lowercase and strip diacritics so "però" matches "pero". */
export function normalizeText(input: string): string {
  return input.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

type Translate = (key: string) => string;

/**
 * Build the search index for a language. `translate` resolves i18n keys; the
 * haystack combines each entry's label with extra searchable text (glossary
 * definition, category) so a query can match meaning, not only the title.
 */
export function buildSearchEntries(translate: Translate): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const module of STUDY_MODULES) {
    const label = translate(`${module.i18nBase}.title`);
    entries.push({
      kind: 'module',
      id: module.id,
      label,
      haystack: normalizeText(`${label} ${module.id}`),
    });
  }

  for (const lab of LABS) {
    const label = translate(`${lab.i18nBase}.title`);
    entries.push({
      kind: 'lab',
      id: lab.id,
      label,
      haystack: normalizeText(`${label} ${lab.id}`),
    });
  }

  for (const simulation of SIMULATIONS) {
    const label = translate(`${simulation.i18nBase}.label`);
    entries.push({
      kind: 'simulation',
      id: simulation.id,
      label,
      haystack: normalizeText(
        `${label} ${simulation.id} ${translate(`${simulation.i18nBase}.intro`)}`,
      ),
    });
  }

  for (const term of GLOSSARY) {
    const label = translate(`${term.i18nBase}.term`);
    const def = translate(`${term.i18nBase}.def`);
    entries.push({
      kind: 'glossary',
      id: term.id,
      label,
      haystack: normalizeText(`${label} ${def} ${term.id} ${term.category}`),
    });
  }

  for (const tool of TOOL_TABS) {
    const label = translate(`tab.${tool}`);
    entries.push({
      kind: 'tool',
      id: tool,
      label,
      haystack: normalizeText(`${label} ${tool}`),
    });
  }

  return entries;
}

/**
 * Filter the index by a query. All whitespace-separated terms must match
 * (AND). Returns at most `limit` entries, ordered by kind priority (module,
 * lab, tool, glossary) then by label, so the most navigational hits lead.
 */
export function searchEntries(
  entries: readonly SearchEntry[],
  query: string,
  limit = 12,
): SearchEntry[] {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const order: Record<SearchKind, number> = {
    module: 0,
    lab: 1,
    tool: 2,
    simulation: 3,
    glossary: 4,
  };

  return entries
    .filter((e) => terms.every((term) => e.haystack.includes(term)))
    .sort(
      (a, b) => order[a.kind] - order[b.kind] || a.label.localeCompare(b.label),
    )
    .slice(0, limit);
}

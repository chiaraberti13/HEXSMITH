import { useEffect, useMemo, useRef, useState } from 'react';
import {
  GLOSSARY,
  GLOSSARY_CATEGORIES,
  GLOSSARY_CATEGORY_FAMILY,
  type GlossaryCategory,
} from '../content/glossary.ts';
import { STUDY_MODULES } from '../content/study.ts';
import { LABS } from '../content/labs.ts';
import { referencesForFamily } from '../content/references.ts';
import { Search, SearchX, X } from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';
import { EmptyState } from './EmptyState.tsx';
import type { Route } from '../navigation.ts';

interface GlossaryPageProps {
  lang: Lang;
  /** Termine da evidenziare (deep link `#/glossary/<id>`). */
  focusId?: string | undefined;
  onNavigate: (route: Route) => void;
}

/** Normalizza per la ricerca: minuscole e senza segni diacritici. */
function fold(value: string): string {
  return value.toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Evidenzia ogni occorrenza (senza distinzione di maiuscole/accenti) della ricerca. */
function Highlight({ text, query }: { text: string; query: string }) {
  const needle = query.trim();
  if (!needle) return <>{text}</>;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'ig'));
  return (
    <>
      {parts.map((part, index) =>
        fold(part) === fold(needle) && part ? (
          <mark key={index} className="wf-glossary__mark">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * Glossario A–Z ricercabile, con filtro per categoria e collegamenti ai moduli di
 * studio e ai laboratori che usano ogni termine (relazione derivata dai cataloghi,
 * quindi sempre coerente con la Guida).
 */
export function GlossaryPage({ lang, focusId, onNavigate }: GlossaryPageProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory | 'all'>('all');
  const searchRef = useRef<HTMLInputElement>(null);
  const hasFilters = query.trim().length > 0 || category !== 'all';

  // Deep link (e.g. from the global search): bring the focused term into view.
  // Guarded for environments without scrollIntoView (jsdom in tests).
  useEffect(() => {
    if (!focusId) return;
    const el = document.getElementById(`wf-term-${focusId}`);
    el?.scrollIntoView?.({ block: 'center' });
  }, [focusId]);

  const entries = useMemo(() => {
    const collator = new Intl.Collator(lang);
    return GLOSSARY.map((term) => ({
      term,
      title: translate(lang, `${term.i18nBase}.term`),
      def: translate(lang, `${term.i18nBase}.def`),
      modules: STUDY_MODULES.filter((m) =>
        m.glossary.includes(term.id as never),
      ),
      labs: LABS.filter((l) => l.glossary.includes(term.id as never)),
      refs: (() => {
        const family = GLOSSARY_CATEGORY_FAMILY[term.category];
        return family ? referencesForFamily(family) : [];
      })(),
    })).sort((a, b) => collator.compare(a.title, b.title));
  }, [lang]);

  const needle = fold(query.trim());
  const visible = entries.filter(
    (entry) =>
      (category === 'all' || entry.term.category === category) &&
      (!needle || fold(`${entry.title} ${entry.def}`).includes(needle)),
  );

  const groups = new Map<string, typeof visible>();
  for (const entry of visible) {
    const letter = fold(entry.title.charAt(0)).toLocaleUpperCase() || '#';
    groups.set(letter, [...(groups.get(letter) ?? []), entry]);
  }

  // Indice A–Z: le lettere presenti sono link che scorrono al gruppo; le assenti
  // restano come riferimento visivo attenuato. Guardato per jsdom (senza scroll).
  const present = new Set(groups.keys());
  const alphabet = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const extra = [...present].filter((l) => !alphabet.includes(l)).sort();
  const indexLetters = [...alphabet, ...extra];
  const jumpTo = (letter: string) =>
    document
      .getElementById(`wf-glossary-letter-${letter}`)
      ?.scrollIntoView?.({ block: 'start' });

  return (
    <div className="wf-glossary">
      <section className="wf-panel wf-glossary__controls">
        <label className="wf-panel__label" htmlFor="wf-glossary-search">
          {t('glossary.search')}
        </label>
        <div className={`wf-search${query ? ' wf-search--clearable' : ''}`}>
          <Search aria-hidden="true" className="wf-search__icon" />
          <input
            id="wf-glossary-search"
            ref={searchRef}
            type="text"
            className="wf-input-text wf-search__input"
            value={query}
            placeholder={t('glossary.placeholder')}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              className="wf-search__clear"
              aria-label={t('glossary.clear')}
              onClick={() => {
                setQuery('');
                searchRef.current?.focus();
              }}
            >
              <X aria-hidden="true" />
            </button>
          )}
        </div>
        <div
          className="wf-segmented"
          role="group"
          aria-label={t('glossary.category')}
        >
          {(['all', ...GLOSSARY_CATEGORIES] as const).map((value) => (
            <button
              key={value}
              type="button"
              className="ds-btn ds-btn--sm"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {value === 'all' ? t('glossary.all') : t(`glossary.cat.${value}`)}
            </button>
          ))}
        </div>
        <div className="wf-glossary__status">
          <p className="wf-detect__hint" role="status">
            {t('glossary.count', { n: visible.length, total: entries.length })}
          </p>
          {hasFilters && (
            <button
              type="button"
              className="ds-btn ds-btn--sm"
              onClick={() => {
                setQuery('');
                setCategory('all');
                searchRef.current?.focus();
              }}
            >
              {t('glossary.reset')}
            </button>
          )}
        </div>
      </section>

      {visible.length === 0 && (
        <EmptyState
          icon={SearchX}
          title={t('glossary.empty')}
          hint={t('glossary.emptyHint')}
        />
      )}

      {visible.length > 0 && (
        <nav className="wf-glossary__index" aria-label={t('glossary.index')}>
          {indexLetters.map((letter) =>
            present.has(letter) ? (
              <button
                key={letter}
                type="button"
                className="wf-glossary__index-link"
                onClick={() => jumpTo(letter)}
              >
                {letter}
              </button>
            ) : (
              <span
                key={letter}
                className="wf-glossary__index-link"
                data-empty="true"
                aria-hidden="true"
              >
                {letter}
              </span>
            ),
          )}
        </nav>
      )}

      {[...groups.entries()].map(([letter, items]) => (
        <section
          key={letter}
          className="wf-panel wf-glossary__group"
          aria-labelledby={`wf-glossary-letter-${letter}`}
        >
          <h3 id={`wf-glossary-letter-${letter}`} className="wf-study__h">
            {letter}
          </h3>
          <dl className="wf-glossary__list">
            {items.map(({ term, title, def, modules, labs, refs }) => (
              <div
                key={term.id}
                id={`wf-term-${term.id}`}
                className="wf-glossary__entry"
                data-focused={focusId === term.id ? 'true' : undefined}
              >
                <dt>
                  <strong>
                    <Highlight text={title} query={query} />
                  </strong>
                  <span className="wf-chip">
                    {t(`glossary.cat.${term.category}`)}
                  </span>
                </dt>
                <dd>
                  <p className="wf-glossary__def">
                    <Highlight text={def} query={query} />
                  </p>
                  {(modules.length > 0 || labs.length > 0) && (
                    <p className="wf-glossary__links">
                      <span className="wf-panel__label">
                        {t('glossary.related')}
                      </span>{' '}
                      {modules.map((module) => (
                        <button
                          key={module.id}
                          type="button"
                          className="ds-btn ds-btn-link"
                          aria-label={`${t('glossary.openModule')}: ${translate(lang, `${module.i18nBase}.title`)}`}
                          onClick={() =>
                            onNavigate({ section: 'guide', item: module.id })
                          }
                        >
                          {t('glossary.openModule')}
                        </button>
                      ))}
                      {labs.map((lab) => (
                        <button
                          key={lab.id}
                          type="button"
                          className="ds-btn ds-btn-link"
                          aria-label={`${t('overview.col.lab')}: ${translate(lang, `${lab.i18nBase}.title`)}`}
                          onClick={() =>
                            onNavigate({ section: 'labs', item: lab.id })
                          }
                        >
                          {t('overview.col.lab')}
                        </button>
                      ))}
                    </p>
                  )}
                  {refs.length > 0 && (
                    <p className="wf-glossary__standards">
                      <span className="wf-panel__label">
                        {t('glossary.standards')}
                      </span>{' '}
                      {refs.map((ref, index) => (
                        <span key={ref.id}>
                          {index > 0 ? ' · ' : ''}
                          <a
                            className="wf-chip"
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${ref.title} — ${ref.url}`}
                          >
                            {ref.code}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      {visible.length > 0 && (
        <p className="wf-glossary__footer">
          {t('glossary.footer', { n: entries.length })}
        </p>
      )}
    </div>
  );
}

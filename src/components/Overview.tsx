import { useMemo, useState } from 'react';
import {
  BookOpen,
  Wrench,
  FlaskConical,
  MonitorPlay,
  ClipboardCheck,
  Search,
  SearchX,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';
import { EmptyState } from './EmptyState.tsx';
import {
  buildSearchEntries,
  searchEntries,
  type SearchKind,
} from '../lib/search.ts';
import { STUDY_MODULES } from '../content/study.ts';
import { LABS, LAB_BY_ID } from '../content/labs.ts';
import {
  PROGRESSION_STAGES,
  labsInStage,
  modulesInStage,
  stageIndex,
} from '../content/progression.ts';
import { SIMULATIONS } from '../content/simulations.ts';
import { ASSESSMENT_ITEMS } from '../content/assessment.ts';
import { TOOL_TABS, type Route } from '../navigation.ts';
import { useAppStore } from '../store.ts';

interface OverviewProps {
  lang: Lang;
  onNavigate: (route: Route) => void;
}

/** Una card «Come funziona»: porta a una sezione, con icona, numero e testo. */
interface HowCard {
  key: string;
  icon: LucideIcon;
  route: Route;
}

const HOW_CARDS: readonly HowCard[] = [
  { key: 'studia', icon: BookOpen, route: { section: 'guide' } },
  {
    key: 'sperimenta',
    icon: Wrench,
    route: { section: 'practice', item: 'tools' },
  },
  {
    key: 'laboratori',
    icon: FlaskConical,
    route: { section: 'practice', item: 'labs' },
  },
  {
    key: 'simula',
    icon: MonitorPlay,
    route: { section: 'practice', item: 'simulations' },
  },
  { key: 'verifica', icon: ClipboardCheck, route: { section: 'assessment' } },
];

/**
 * Panoramica: identità del prodotto e punto di partenza del percorso, nello stile
 * del design system Studio (occhiello + titolo + sottotitolo, hero «Inizia qui» con
 * azioni, card «Come funziona», ricerca, percorso ordinato e accesso agli strumenti).
 * Tutto deriva dai cataloghi: nessun contenuto dichiarato che non esista davvero.
 */
export function Overview({ lang, onNavigate }: OverviewProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);

  const [query, setQuery] = useState('');
  const assessment = useAppStore((state) => state.assessment);
  const attempted = ASSESSMENT_ITEMS.filter(
    (item) => assessment[item.id] !== undefined,
  ).length;
  const correct = ASSESSMENT_ITEMS.filter(
    (item) => assessment[item.id]?.correct,
  ).length;
  const entries = useMemo(
    () => buildSearchEntries((key) => translate(lang, key)),
    [lang],
  );
  const results = useMemo(
    () => searchEntries(entries, query),
    [entries, query],
  );

  const searchRoute = (kind: SearchKind, id: string): Route => {
    switch (kind) {
      case 'module':
        return { section: 'guide', item: id };
      case 'lab':
        return { section: 'labs', item: id };
      case 'glossary':
        return { section: 'glossary', item: id };
      case 'tool':
        return { section: 'tools', item: id };
      case 'simulation':
        return { section: 'simulations', item: id };
    }
  };

  // «Inizia il percorso»: primo modulo del primo stadio didattico.
  const firstModule = modulesInStage(PROGRESSION_STAGES[0])[0];
  const startPath = () =>
    onNavigate(
      firstModule
        ? { section: 'guide', item: firstModule }
        : { section: 'guide' },
    );

  return (
    <div className="wf-overview">
      {/* The welcome hero is the page head of the overview: one title, no stacked header + banner. */}
      <section className="ds-hero wf-hero-page" aria-labelledby="wf-hero-title">
        <p className="ds-eyebrow">{t('overview.hero.eyebrow')}</p>
        <h1 id="wf-hero-title" className="ds-hero-title">
          <span className="ds-sr-only">{t('section.overview')}: </span>
          {t('overview.hero.title')}
        </h1>
        <p className="ds-hero-lead">{t('overview.subtitle')}</p>
        <p className="ds-hero-note">{t('overview.privacy')}</p>
        <div className="ds-hero-actions">
          <button
            type="button"
            className="ds-btn ds-btn-primary"
            onClick={startPath}
          >
            {t('overview.hero.ctaPrimary')}
          </button>
          <button
            type="button"
            className="ds-btn"
            onClick={() => onNavigate({ section: 'practice' })}
          >
            {t('overview.openPractice')}
          </button>
        </div>
      </section>

      {/* Where to start: the concise, numbered recommended path, aligned with the
          sibling apps. It is the short on-ramp above the detailed progression below. */}
      <section className="wf-start" aria-labelledby="wf-start-title">
        <div className="wf-start__head">
          <div>
            <p className="ds-eyebrow">{t('overview.start.eyebrow')}</p>
            <h2 id="wf-start-title" className="ds-h2">
              {t('overview.start.title')}
            </h2>
            <p className="wf-start__lead">{t('overview.start.lead')}</p>
          </div>
          <button type="button" className="ds-btn ds-btn-primary wf-start__cta" onClick={startPath}>
            {t('overview.start.cta')}
          </button>
        </div>
        <ol className="wf-start__steps">
          {(
            [
              { n: 1, key: 'studia', route: { section: 'guide' } as Route },
              { n: 2, key: 'sperimenta', route: { section: 'practice' } as Route },
              { n: 3, key: 'verifica', route: { section: 'assessment' } as Route },
            ]
          ).map((step) => (
            <li key={step.key} className="wf-start__step">
              <span className="wf-start__k">
                {t('overview.start.word')} {step.n} · {t(`overview.start.${step.key}.name`)}
              </span>
              <span className="wf-start__b">{t(`overview.start.${step.key}.body`)}</span>
              <button
                type="button"
                className="wf-start__link"
                onClick={() => onNavigate(step.route)}
              >
                {t(`overview.start.${step.key}.cta`)}
                <ArrowRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <p className="wf-start__note">{t('overview.start.note')}</p>
      </section>

      <section className="wf-overview-stats" aria-label={t('overview.stats')}>
        <div className="ds-card wf-stat">
          <strong>{STUDY_MODULES.length}</strong>
          <span>{t('progression.modules')}</span>
        </div>
        <div className="ds-card wf-stat">
          <strong>{LABS.length}</strong>
          <span>{t('section.labs')}</span>
        </div>
        <div className="ds-card wf-stat">
          <strong>
            {SIMULATIONS.reduce((n, item) => n + item.cases.length, 0)}
          </strong>
          <span>{t('overview.simCases')}</span>
        </div>
        <button
          type="button"
          className="ds-card ds-card--interactive wf-stat wf-stat-progress"
          onClick={() => onNavigate({ section: 'assessment' })}
        >
          <div className="wf-stat-progress-line">
            <strong>
              {correct}/{ASSESSMENT_ITEMS.length}
            </strong>
            <span>{t('overview.correct')}</span>
          </div>
          <progress
            aria-label={t('overview.correct')}
            max={ASSESSMENT_ITEMS.length}
            value={correct}
          />
          <span>
            {attempted}/{ASSESSMENT_ITEMS.length} {t('overview.attempted')}
          </span>
        </button>
      </section>

      <section aria-labelledby="wf-overview-how">
        <h2 id="wf-overview-how" className="wf-study__h">
          {t('overview.how.title')}
        </h2>
        <div className="wf-features">
          {HOW_CARDS.map((card) => {
            const CardIcon = card.icon;
            return (
              <button
                key={card.key}
                type="button"
                className="wf-feature"
                onClick={() => onNavigate(card.route)}
              >
                <span className="wf-feature__top">
                  <span className="wf-feature__icon">
                    <CardIcon aria-hidden="true" />
                  </span>
                </span>
                <span className="wf-feature__title">
                  {t(`overview.how.${card.key}.title`)}
                </span>
                <span className="wf-feature__desc">
                  {t(`overview.how.${card.key}.desc`)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="wf-panel" aria-labelledby="wf-overview-search">
        <h3 id="wf-overview-search" className="wf-study__h">
          {t('search.title')}
        </h3>
        <div className="wf-search">
          <Search aria-hidden="true" className="wf-search__icon" />
          <input
            type="search"
            className="wf-select wf-search__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            aria-label={t('search.title')}
            spellCheck={false}
          />
        </div>
        {query.trim() !== '' &&
          (results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title={t('search.empty')}
              hint={t('search.emptyHint')}
            />
          ) : (
            <ul className="wf-search__results" aria-label={t('search.results')}>
              {results.map((r) => (
                <li key={`${r.kind}:${r.id}`}>
                  <button
                    type="button"
                    className="wf-search__hit"
                    onClick={() => onNavigate(searchRoute(r.kind, r.id))}
                  >
                    <span className="wf-chip">
                      {t(`search.kind.${r.kind}`)}
                    </span>
                    <span className="wf-search__label">{r.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
      </section>

      <section className="wf-panel" aria-labelledby="wf-overview-progress">
        <h3 id="wf-overview-progress" className="wf-study__h">
          {t('progression.title')}
        </h3>
        <p className="wf-op__description">{t('progression.desc')}</p>
        <ol className="wf-progression">
          {PROGRESSION_STAGES.map((stage) => {
            const mods = modulesInStage(stage);
            const stageLabs = labsInStage(stage);
            return (
              <li
                key={stage}
                className="wf-progression__stage"
                data-stage={stage}
              >
                <div className="wf-progression__head">
                  <span className="wf-progression__num">
                    {stageIndex(stage) + 1}
                  </span>
                  <h4 className="wf-progression__name">
                    {t(`progression.stage.${stage}`)}
                  </h4>
                </div>
                <p className="wf-progression__desc">
                  {t(`progression.stage.${stage}.desc`)}
                </p>
                {mods.length > 0 && (
                  <div className="wf-progression__row">
                    <span className="wf-progression__label">
                      {t('progression.modules')}
                    </span>
                    {mods.map((id) => {
                      const mod = STUDY_MODULES.find((m) => m.id === id);
                      if (!mod) return null;
                      const title = translate(lang, `${mod.i18nBase}.title`);
                      return (
                        <button
                          key={id}
                          type="button"
                          className="ds-btn ds-btn--sm"
                          onClick={() =>
                            onNavigate({ section: 'guide', item: id })
                          }
                        >
                          {title}
                        </button>
                      );
                    })}
                  </div>
                )}
                {stageLabs.length > 0 && (
                  <div className="wf-progression__row">
                    <span className="wf-progression__label">
                      {t('progression.labs')}
                    </span>
                    {stageLabs.map((id) => {
                      const lab = LAB_BY_ID.get(id);
                      if (!lab) return null;
                      const title = translate(lang, `${lab.i18nBase}.title`);
                      return (
                        <button
                          key={id}
                          type="button"
                          className="ds-btn ds-btn--sm"
                          onClick={() =>
                            onNavigate({ section: 'labs', item: id })
                          }
                        >
                          {title}
                        </button>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="wf-panel" aria-labelledby="wf-overview-tools">
        <h3 id="wf-overview-tools" className="wf-study__h">
          {t('overview.tools.title')}
        </h3>
        <div className="wf-overview__tools">
          {TOOL_TABS.map((tool) => (
            <button
              key={tool}
              type="button"
              className="ds-btn"
              onClick={() => onNavigate({ section: 'tools', item: tool })}
            >
              {t(`tab.${tool}`)}
            </button>
          ))}
        </div>
      </section>

      <p className="wf-overview__coverage wf-detect__hint">
        {t('overview.coverage', {
          modules: STUDY_MODULES.length,
          labs: LABS.length,
          sims: SIMULATIONS.reduce((n, s) => n + s.cases.length, 0),
          items: ASSESSMENT_ITEMS.length,
        })}{' '}
        {t('overview.coverageNote')}
      </p>
    </div>
  );
}

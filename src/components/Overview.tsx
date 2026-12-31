import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  BookOpen,
  FlaskConical,
  MonitorPlay,
  Wrench,
  Library,
  ClipboardCheck,
  Play,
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
} from '../content/progression.ts';
import { SIMULATIONS } from '../content/simulations.ts';
import { ASSESSMENT_ITEMS } from '../content/assessment.ts';
import { TOOL_TABS, type Route } from '../navigation.ts';
import { useAppStore } from '../store.ts';
import { GLOSSARY } from '../content/glossary.ts';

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
  { key: 'practice', icon: FlaskConical, route: { section: 'practice' } },
  { key: 'glossary', icon: Library, route: { section: 'glossary' } },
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
  const attempts = ASSESSMENT_ITEMS.filter((item) => assessment[item.id]);
  const correct = attempts.filter(
    (item) => assessment[item.id]?.correct,
  ).length;
  const pending = ASSESSMENT_ITEMS.find((item) => !assessment[item.id]);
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

  // New-local bilingual strings for the shared "impostazione" header (hero flow +
  // the tile-grid subtitle). The rest of the page keeps the typed catalog.
  const tr = (it: string, en: string) => (lang === 'it' ? it : en);
  const pendingModule = pending
    ? STUDY_MODULES.find((m) => m.id === pending.moduleId)
    : undefined;
  // One recommended lab per stage, in the order of the learning path.
  const stageLabs = PROGRESSION_STAGES.flatMap((stage) => {
    const lab = LAB_BY_ID.get(labsInStage(stage)[0] ?? '');
    return lab ? [{ stage, lab }] : [];
  });
  const recLab = LABS[0];
  const recLabTitle = recLab ? t(`${recLab.i18nBase}.title`) : '';

  return (
    <div className="wf-overview eco-dashboard-stack">
      {/* Shared ecosystem "impostazione" header, scoped to .studio so the wf-*
          sections below keep their own styling. Hero + interactive learning flow,
          a stat row and the "choose an activity" tile grid. */}
      <div className="studio">
        <div className="fade eco-dashboard-stack">
          <section className="hero">
            <div>
              <div className="eyebrow">{t('overview.hero.eyebrow')}</div>
              <h1 id="wf-hero-title">
                <span className="ds-sr-only">{t('section.overview')}: </span>
                {t('overview.hero.title')}
              </h1>
              <p>{t('overview.subtitle')}</p>
              <div className="actions">
                <button
                  type="button"
                  className="st-btn primary"
                  onClick={startPath}
                >
                  <Play aria-hidden="true" />
                  {t('overview.hero.ctaPrimary')}
                </button>
                <button
                  type="button"
                  className="st-btn"
                  onClick={() => onNavigate({ section: 'practice' })}
                >
                  {t('overview.openPractice')}
                </button>
              </div>
              <div className="hint">{t('overview.privacy')}</div>
            </div>
            <div className="flow prac-preview">
              <div className="flow-top">
                <span>{tr('Anteprima pratica', 'Practice preview')}</span>
                <span className="status">
                  {tr('Scenario sintetico', 'Synthetic scenario')}
                </span>
              </div>
              <div className="prac-tiles">
                <div className="prac-tile active">
                  <span>{tr('Laboratorio', 'Lab')}</span>
                  <strong>{recLabTitle}</strong>
                </div>
                <div className="prac-tile">
                  <span>{tr('Strumenti', 'Tools')}</span>
                  <strong>
                    {recLab ? String(recLab.toolIds.length) : '—'}
                  </strong>
                </div>
                <div className="prac-tile">
                  <span>{tr('Concetti', 'Concepts')}</span>
                  <strong>
                    {recLab ? String(recLab.glossary.length) : '—'}
                  </strong>
                </div>
              </div>
              <p className="prac-cap">
                {tr(
                  "Identifica il formato, trasforma i dati e verifica i limiti dell'evidenza.",
                  'Identify the format, transform the data and check the limits of the evidence.',
                )}
              </p>
              <button
                type="button"
                className="st-btn primary"
                onClick={() => onNavigate({ section: 'practice' })}
              >
                {tr('Prova lo scenario', 'Try the scenario')}
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </section>

          <div className="eco-stats">
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>{TOOL_TABS.length}</strong>
                <Wrench className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('section.tools')}</span>
            </div>
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>{LABS.length}</strong>
                <FlaskConical className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('section.labs')}</span>
            </div>
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>
                  {SIMULATIONS.reduce((n, item) => n + item.cases.length, 0)}
                </strong>
                <MonitorPlay className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('overview.simCases')}</span>
            </div>
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>{STUDY_MODULES.length}</strong>
                <BookOpen className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('overview.statModules')}</span>
            </div>
          </div>

          <section className="eco-dashboard-section">
            <div className="sectionhead">
              <h2 id="wf-overview-how">{t('overview.how.title')}</h2>
              <span>
                {tr(
                  'Teoria → esperienza → verifica',
                  'Theory → experience → assessment',
                )}
              </span>
            </div>
            <div className="eco-dashboard-grid">
              {HOW_CARDS.map((card) => {
                const CardIcon = card.icon;
                return (
                  <button
                    key={card.key}
                    type="button"
                    className="eco-card eco-dashboard-card"
                    onClick={() => onNavigate(card.route)}
                  >
                    <span className="eco-tile" aria-hidden="true">
                      <CardIcon />
                    </span>
                    <h3>{t(`section.${card.route.section}`)}</h3>
                    <p>{t(`overview.how.${card.key}.desc`)}</p>
                    <span className="eco-actions">
                      {tr('Apri', 'Open')}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Same composition as CRACKLAB and BITERADAR (shared studio.css): progress with
          the recommended next step, then recommended activities beside the learning path. */}
      <div className="studio">
        <section
          className="eco-controls eco-progress-panel"
          aria-labelledby="wf-overview-assessment"
        >
          <h2 className="eco-subhead" id="wf-overview-assessment">
            {t('overview.progress.title')}
          </h2>
          <div className="eco-stats">
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>
                  {attempts.length}/{ASSESSMENT_ITEMS.length}
                </strong>
                <ClipboardCheck className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('overview.progress.attempted')}</span>
            </div>
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>
                  {correct}/{ASSESSMENT_ITEMS.length}
                </strong>
                <CheckCircle2 className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('overview.progress.correct')}</span>
            </div>
            <div className="eco-stat">
              <div className="eco-stat-top">
                <strong>{GLOSSARY.length}</strong>
                <Library className="eco-stat-icon" aria-hidden="true" />
              </div>
              <span>{t('section.glossary')}</span>
            </div>
          </div>
          <div className="mission-row">
            <span className="tile-icon" aria-hidden="true">
              <ClipboardCheck />
            </span>
            <div>
              <h3>
                {pendingModule
                  ? translate(lang, `${pendingModule.i18nBase}.title`)
                  : t('overview.progress.review')}
              </h3>
              <p>
                {t(
                  pending
                    ? 'overview.progress.resume'
                    : 'overview.progress.review',
                )}
              </p>
            </div>
            <button
              type="button"
              className="st-btn primary"
              aria-label={t(
                pending
                  ? 'overview.progress.resume'
                  : 'overview.progress.review',
              )}
              onClick={() =>
                onNavigate(
                  pending
                    ? { section: 'assessment', item: pending.moduleId }
                    : { section: 'assessment' },
                )
              }
            >
              {t('practice.open')} <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </section>

        <div className="split">
          <section className="panel" aria-labelledby="wf-overview-recommended">
            <div className="panelhead">
              <h2 id="wf-overview-recommended">
                {tr('Attività consigliata', 'Recommended activity')}
              </h2>
            </div>
            {stageLabs.map(({ stage, lab }) => (
              <div key={lab.id} className="mission-row">
                <span className="tile-icon" aria-hidden="true">
                  <FlaskConical />
                </span>
                <div>
                  <h3>{translate(lang, `${lab.i18nBase}.title`)}</h3>
                  <p>{t(`progression.stage.${stage}`)}</p>
                </div>
                <button
                  type="button"
                  className="st-btn"
                  onClick={() => onNavigate({ section: 'labs', item: lab.id })}
                >
                  {t('practice.open')} <ArrowRight aria-hidden="true" />
                </button>
              </div>
            ))}
          </section>
          <section className="panel" aria-labelledby="wf-overview-progress">
            <div className="panelhead">
              <h2 id="wf-overview-progress">
                {tr('Il tuo percorso', 'Your learning path')}
              </h2>
            </div>
            {PROGRESSION_STAGES.map((stage, i) => {
              const first = modulesInStage(stage)[0];
              return (
                <div key={stage} className="module-row" data-stage={stage}>
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <strong>{t(`progression.stage.${stage}`)}</strong>
                    <br />
                    <small>{t(`progression.stage.${stage}.desc`)}</small>
                  </div>
                  <button
                    type="button"
                    className="st-btn"
                    aria-label={`${t('practice.open')}: ${t(`progression.stage.${stage}`)}`}
                    onClick={() =>
                      onNavigate(
                        first
                          ? { section: 'guide', item: first }
                          : { section: 'guide' },
                      )
                    }
                  >
                    {t('practice.open')}
                  </button>
                </div>
              );
            })}
          </section>
        </div>
      </div>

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

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Braces,
  FlaskConical,
  Library,
  ClipboardCheck,
  Play,
  Pause,
  Search,
  SearchX,
  ShieldCheck,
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
  const flow: { Icon: LucideIcon; name: string; caption: string }[] = [
    {
      Icon: Braces,
      name: tr('Contesto', 'Context'),
      caption: tr(
        'Identifica il formato, la sorgente e il significato dei dati.',
        'Identify the format, source and meaning of the data.',
      ),
    },
    {
      Icon: ArrowLeftRight,
      name: tr('Trasforma', 'Transform'),
      caption: tr(
        'Confronta input e output di una trasformazione locale.',
        'Compare input and output of a local transformation.',
      ),
    },
    {
      Icon: ShieldCheck,
      name: tr('Difendi', 'Defend'),
      caption: tr(
        "Spiega i limiti dell'evidenza e scegli la difesa.",
        'Explain the limits of the evidence and choose the defense.',
      ),
    },
  ];
  const [step, setStep] = useState(0);
  const flowTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);
  const stopFlow = () => {
    if (flowTimer.current) {
      clearInterval(flowTimer.current);
      flowTimer.current = null;
    }
    setPlaying(false);
  };
  useEffect(() => () => stopFlow(), []);
  const playFlow = () => {
    if (flowTimer.current) {
      stopFlow();
      return;
    }
    setStep(0);
    setPlaying(true);
    flowTimer.current = setInterval(() => {
      setStep((s) => {
        if (s >= flow.length - 1) {
          stopFlow();
          return s;
        }
        return s + 1;
      });
    }, 1300);
  };
  const advanceFlow = () => {
    stopFlow();
    setStep((s) => (s + 1) % flow.length);
  };

  return (
    <div className="wf-overview">
      {/* Shared ecosystem "impostazione" header, scoped to .studio so the wf-*
          sections below keep their own styling. Hero + interactive learning flow,
          a stat row and the "choose an activity" tile grid. */}
      <div className="studio">
        <div className="fade">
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
            <div className="flow">
              <div className="flow-top">
                <span>{tr('Flusso di apprendimento', 'Learning flow')}</span>
                <span className="status">
                  <i className="dot" aria-hidden="true" />
                  {tr('Demo locale', 'Local demo')}
                </span>
              </div>
              <div className="flow-lane">
                {flow.map((f, i) => {
                  const Icon = f.Icon;
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`flow-node${step === i ? ' active' : ''}`}
                      onClick={() => {
                        stopFlow();
                        setStep(i);
                      }}
                    >
                      <span className="flow-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span>{f.name}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flow-caption" aria-live="polite">
                {flow[step]?.caption ?? ''}
              </div>
              <div className="line" aria-hidden="true">
                <span
                  style={{ width: `${((step + 1) * 100) / flow.length}%` }}
                />
              </div>
              <div className="flow-bottom">
                <button type="button" className="st-btn" onClick={playFlow}>
                  {playing ? (
                    <Pause aria-hidden="true" />
                  ) : (
                    <Play aria-hidden="true" />
                  )}
                  {playing ? tr('Pausa', 'Pause') : tr('Riproduci', 'Play')}
                </button>
                <button type="button" className="st-btn" onClick={advanceFlow}>
                  {tr('Passo successivo', 'Next step')}
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <div className="stats">
            <div className="stat">
              <strong>{TOOL_TABS.length}</strong>
              <span>{t('section.tools')}</span>
            </div>
            <div className="stat">
              <strong>{LABS.length}</strong>
              <span>{t('section.labs')}</span>
            </div>
            <div className="stat">
              <strong>
                {SIMULATIONS.reduce((n, item) => n + item.cases.length, 0)}
              </strong>
              <span>{t('overview.simCases')}</span>
            </div>
            <div className="stat">
              <strong>{STUDY_MODULES.length}</strong>
              <span>{t('overview.statModules')}</span>
            </div>
          </div>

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
        </div>
      </div>

      <section
        className="eco-controls"
        aria-labelledby="wf-overview-assessment"
      >
        <h2 className="eco-subhead" id="wf-overview-assessment">
          {t('overview.progress.title')}
        </h2>
        <div className="eco-stats">
          <div className="eco-stat">
            <strong>
              {attempts.length}/{ASSESSMENT_ITEMS.length}
            </strong>
            <span>{t('overview.progress.attempted')}</span>
          </div>
          <div className="eco-stat">
            <strong>{correct}</strong>
            <span>{t('overview.progress.correct')}</span>
          </div>
          <div className="eco-stat">
            <strong>{GLOSSARY.length}</strong>
            <span>{t('section.glossary')}</span>
          </div>
        </div>
        <progress
          value={attempts.length}
          max={ASSESSMENT_ITEMS.length}
          aria-label={t('overview.progress.attempted')}
        />
        <div className="eco-actions">
          <button
            type="button"
            className="ds-btn ds-btn-primary"
            onClick={() =>
              onNavigate(
                pending
                  ? { section: 'assessment', item: pending.moduleId }
                  : { section: 'assessment' },
              )
            }
          >
            {t(
              pending ? 'overview.progress.resume' : 'overview.progress.review',
            )}
          </button>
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

import {
  LayoutGrid,
  ArrowRight,
  ArrowLeftRight,
  Binary,
  Cookie,
  Database,
  FileSearch,
  FlaskConical,
  Fingerprint,
  Globe,
  KeyRound,
  Layers,
  MonitorPlay,
  Network,
  Regex,
  Repeat,
  ShieldAlert,
  ShieldBan,
  ShieldCheck,
  SquareTerminal,
  Stamp,
  Syringe,
  TextSearch,
  UserCheck,
  Waypoints,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';
import { TOOL_TABS, type Route, type PracticeCategory } from '../navigation.ts';
import { LABS } from '../content/labs.ts';
import { SIMULATIONS } from '../content/simulations.ts';
import {
  LAB_STAGE,
  PROGRESSION_STAGES,
  type ProgressionStage,
} from '../content/progression.ts';
import { normalizeText } from '../lib/search.ts';

interface PracticeHubProps {
  lang: Lang;
  query: string;
  category?: PracticeCategory | undefined;
  onCategoryChange?: (category?: PracticeCategory) => void;
  onQueryChange: (value: string) => void;
  /** Filtro per tappa, tenuto nel parent così sopravvive al ritorno dalla Pratica. */
  stage?: ProgressionStage | 'all';
  onStageChange?: (stage: ProgressionStage | 'all') => void;
  /** Apre l'elemento della Pratica a pieno schermo (rotte storiche tools/labs/simulations). */
  onOpen: (route: Route) => void;
}

/** Icona legata all'argomento di ogni scheda; il gruppo resta il ripiego. */
const ENTRY_ICON: Readonly<Record<string, LucideIcon>> = {
  transform: Repeat,
  compose: Layers,
  context: TextSearch,
  payloads: Syringe,
  regex: Regex,
  access: UserCheck,
  artifact: FileSearch,
  cookie: Cookie,
  csrf: ShieldAlert,
  flow: Workflow,
  hashing: Fingerprint,
  hmac: Stamp,
  http: Globe,
  playground: FlaskConical,
  proxy: Waypoints,
  sqli: Database,
  terminal: SquareTerminal,
  traffic: Network,
  websec: ShieldCheck,
  jwt: KeyRound,
  csp: ShieldBan,
  cors: ArrowLeftRight,
  encoding: Binary,
};

interface Entry {
  route: Route;
  title: string;
  description: string;
  stage?: ProgressionStage | undefined;
}

interface Group {
  key: PracticeCategory;
  icon: LucideIcon;
  title: string;
  desc: string;
  entries: readonly Entry[];
}

/**
 * Catalogo a schede della Pratica: Strumenti, Laboratori e Simulazioni in un'unica
 * pagina scansionabile. Ogni scheda apre l'elemento a pieno schermo (rotta storica
 * invariata); da lì si torna qui con il breadcrumb «Torna alla Pratica». Ordine dei
 * gruppi stabile e condiviso fra i prodotti dell'ecosistema.
 */
export function PracticeHub({
  lang,
  onOpen,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  stage = 'all',
  onStageChange,
}: PracticeHubProps) {
  const t = (key: string) => translate(lang, key);
  const groups: readonly Group[] = [
    {
      key: 'tools',
      icon: Wrench,
      title: t('section.tools'),
      desc: t('practice.group.tools.desc'),
      entries: TOOL_TABS.map((id) => ({
        route: { section: 'tools', item: id },
        title: t(`tab.${id}`),
        description: t(`guide.${id}`),
      })),
    },
    {
      key: 'labs',
      icon: FlaskConical,
      title: t('section.labs'),
      desc: t('practice.group.labs.desc'),
      entries: LABS.map((lab) => ({
        route: { section: 'labs', item: lab.id },
        title: t(`${lab.i18nBase}.title`),
        stage: LAB_STAGE[lab.id],
        description: t(
          lab.id === 'playground' ? 'guide.playground' : `hint.lab.${lab.id}`,
        ),
      })),
    },
    {
      key: 'simulations',
      icon: MonitorPlay,
      title: t('section.simulations'),
      desc: t('practice.group.sims.desc'),
      entries: SIMULATIONS.map((scenario) => ({
        route: { section: 'simulations', item: scenario.id },
        title: t(`${scenario.i18nBase}.label`),
        description: t(`${scenario.i18nBase}.intro`),
      })),
    },
  ];

  const normalized = normalizeText(query);
  const words = normalized.split(/\s+/).filter(Boolean);
  const visibleGroups = groups
    .filter((group) => !category || group.key === category)
    .map((group) => ({
      ...group,
      entries: group.entries.filter(
        (entry) =>
          words.every((word) =>
            normalizeText(
              `${entry.title} ${entry.description} ${entry.route.item ?? ''}`,
            ).includes(word),
          ) &&
          (category !== 'labs' ||
            group.key !== 'labs' ||
            stage === 'all' ||
            entry.stage === stage),
      ),
    }))
    .filter((group) => group.entries.length > 0);
  const count = visibleGroups.reduce(
    (sum, group) => sum + group.entries.length,
    0,
  );

  return (
    <div className="wf-practice eco-catalog-stack">
      <header className="eco-manual-head">
        <p className="ds-eyebrow">{t('overview.eyebrow')}</p>
        <h1>{t('section.practice')}</h1>
        <p>{t('practice.lead')}</p>
      </header>
      <div className="eco-stats">
        <div className="eco-stat">
          <div className="eco-stat-top">
            <strong>
              {groups.reduce((sum, group) => sum + group.entries.length, 0)}
            </strong>
            <LayoutGrid className="eco-stat-icon" aria-hidden="true" />
          </div>
          <span>{lang === 'it' ? 'Attività' : 'Activities'}</span>
        </div>
        {groups.map((group) => (
          <div className="eco-stat" key={group.key}>
            <div className="eco-stat-top">
              <strong>{group.entries.length}</strong>
              <group.icon className="eco-stat-icon" aria-hidden="true" />
            </div>
            <span>{group.title}</span>
          </div>
        ))}
      </div>
      {!category && !query.trim() && (
        <section
          className="eco-controls"
          aria-labelledby="wf-practice-recommended"
        >
          <h2 id="wf-practice-recommended" className="eco-subhead">
            {t('practice.recommended')}
          </h2>
          <p>{t('practice.recommended.desc')}</p>
          <div className="eco-actions">
            <button
              type="button"
              className="ds-btn ds-btn-primary"
              onClick={() => onOpen({ section: 'tools', item: 'transform' })}
            >
              {t('practice.open')}: {t('tab.transform')}{' '}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
      <section className="eco-controls">
        {onCategoryChange && (
          <div
            className="eco-pills"
            role="group"
            aria-label={t('practice.categories')}
          >
            <button
              type="button"
              className="ds-btn"
              aria-pressed={!category}
              onClick={() => {
                onStageChange?.('all');
                onCategoryChange();
              }}
            >
              {t('practice.all')}
            </button>
            {groups.map((group) => {
              return (
                <button
                  key={group.key}
                  type="button"
                  className="ds-btn"
                  aria-pressed={category === group.key}
                  onClick={() => {
                    onStageChange?.('all');
                    onCategoryChange(group.key);
                  }}
                >
                  <span>{group.title}</span>
                  <span className="eco-chipcount">{group.entries.length}</span>
                </button>
              );
            })}
          </div>
        )}
        <div className="eco-searchrow">
          <label htmlFor="wf-practice-search">
            {t('practice.search')}
            <input
              id="wf-practice-search"
              type="search"
              className="ds-input"
              placeholder={t('practice.search')}
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </label>
          {category === 'labs' && (
            <label>
              <span>{t('progression.title')}</span>
              <select
                className="ds-select"
                value={stage}
                onChange={(event) =>
                  onStageChange?.(
                    event.target.value as ProgressionStage | 'all',
                  )
                }
              >
                <option value="all">{t('practice.allStages')}</option>
                {PROGRESSION_STAGES.map((id) => (
                  <option key={id} value={id}>
                    {t(`progression.stage.${id}`)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            className="ds-btn"
            disabled={!query && !category && stage === 'all'}
            onClick={() => {
              onQueryChange('');
              onStageChange?.('all');
              onCategoryChange?.();
            }}
          >
            {t('practice.reset')}
          </button>
        </div>
        <p role="status" className="eco-count">
          {t('practice.results')}: {count}
        </p>
      </section>

      {count === 0 && <p className="wf-panel">{t('search.emptyHint')}</p>}
      {visibleGroups.map((group) => {
        return (
          <section
            key={group.key}
            className="eco-dashboard-section"
            aria-labelledby={`wf-practice-${group.key}`}
          >
            <div className="eco-cardhead">
              <h2 className="eco-subhead" id={`wf-practice-${group.key}`}>
                {group.title}
              </h2>
              <span className="eco-tag">{group.entries.length}</span>
            </div>
            <p>{group.desc}</p>
            <ul className="eco-grid eco-practice-grid" role="list">
              {group.entries.map((entry) => {
                const EntryIcon =
                  (entry.route.item && ENTRY_ICON[entry.route.item]) ||
                  group.icon;
                return (
                  <li key={`${entry.route.section}-${entry.route.item}`}>
                    <button
                      type="button"
                      className="eco-card"
                      onClick={() => onOpen(entry.route)}
                    >
                      <span className="eco-tile" aria-hidden="true">
                        <EntryIcon />
                      </span>
                      <span className="eco-card-title">{entry.title}</span>
                      <span className="eco-card-desc">{entry.description}</span>
                      {entry.stage && (
                        <span className="eco-tag eco-tag--area">
                          {t(`progression.stage.${entry.stage}`)}
                        </span>
                      )}
                      <span className="eco-actions">
                        {t('practice.open')} <ArrowRight aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

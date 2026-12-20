import {
  ChevronRight,
  FlaskConical,
  MonitorPlay,
  Search,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';
import { TOOL_TABS, type Route } from '../navigation.ts';
import { LABS } from '../content/labs.ts';
import { SIMULATIONS } from '../content/simulations.ts';

interface PracticeHubProps {
  lang: Lang;
  query: string;
  onQueryChange: (value: string) => void;
  /** Apre l'elemento della Pratica a pieno schermo (rotte storiche tools/labs/simulations). */
  onOpen: (route: Route) => void;
}

interface Entry {
  route: Route;
  title: string;
  description: string;
}

interface Group {
  key: string;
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
        description: t(
          lab.id === 'playground' ? 'guide.playground' : `hint.lab.${lab.id}`,
        ),
      })),
    },
    {
      key: 'sims',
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

  const normalized = query.trim().toLocaleLowerCase(lang);
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      entries: group.entries.filter((entry) =>
        `${entry.title} ${entry.description}`
          .toLocaleLowerCase(lang)
          .includes(normalized),
      ),
    }))
    .filter((group) => group.entries.length > 0);
  const count = visibleGroups.reduce(
    (sum, group) => sum + group.entries.length,
    0,
  );

  return (
    <div className="wf-practice">
      <header className="ds-page-head wf-practice__intro">
        <p className="ds-eyebrow">{t('overview.eyebrow')}</p>
        <h2 className="ds-h1">{t('section.practice')}</h2>
        <p className="ds-lead">{t('practice.lead')}</p>
      </header>
      <div className="wf-practice__find">
        <label className="ds-sr-only" htmlFor="wf-practice-search">
          {t('practice.search')}
        </label>
        <div className="wf-search">
          <Search aria-hidden="true" className="wf-search__icon" />
          <input
            id="wf-practice-search"
            type="search"
            className="ds-input wf-search__input"
            placeholder={t('practice.search')}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </div>
        {normalized && (
          <p role="status" className="wf-practice__status">
            {t('practice.results')}: {count}
          </p>
        )}
      </div>

      {count === 0 && <p className="wf-panel">{t('search.emptyHint')}</p>}
      {visibleGroups.map((group) => {
        const GroupIcon = group.icon;
        return (
          <section
            key={group.key}
            className="wf-practice__group"
            aria-labelledby={`wf-practice-${group.key}`}
          >
            <div className="wf-practice__grouphead">
              <GroupIcon
                aria-hidden="true"
                className="wf-practice__groupicon"
              />
              <div>
                <h3
                  id={`wf-practice-${group.key}`}
                  className="wf-practice__grouptitle"
                >
                  {group.title}
                </h3>
                <p className="wf-practice__groupdesc">{group.desc}</p>
              </div>
              <span className="wf-chip wf-practice__count">
                {group.entries.length}
              </span>
            </div>
            <ul className="wf-practice__grid" role="list">
              {group.entries.map((entry) => (
                <li key={`${entry.route.section}-${entry.route.item}`}>
                  <button
                    type="button"
                    className="ds-card ds-card--interactive wf-practice__card"
                    onClick={() => onOpen(entry.route)}
                  >
                    <span className="wf-practice__cardbody">
                      <span className="wf-practice__cardtitle">
                        {entry.title}
                      </span>
                      <span className="wf-practice__carddesc">
                        {entry.description}
                      </span>
                    </span>
                    <span className="wf-practice__cardcta">
                      {t('practice.open')}
                      <ChevronRight aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

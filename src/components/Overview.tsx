import { useMemo, useState } from 'react';
import { ShieldCheck, Search } from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';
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
import {
  ASSESSMENT_ITEMS,
  ASSESSMENT_BY_MODULE,
} from '../content/assessment.ts';
import { OPERATION_BY_ID } from '../content/operations.ts';
import { TOOL_TABS, type Route } from '../navigation.ts';

interface OverviewProps {
  lang: Lang;
  onNavigate: (route: Route) => void;
}

/**
 * Panoramica: identità del prodotto, catena didattica con la copertura reale (ogni
 * cella è un link solo se il contenuto esiste, altrimenti «Pianificato») e accesso
 * rapido agli strumenti. La tabella è derivata dai cataloghi: non può dichiarare
 * contenuti che non ci sono.
 */
export function Overview({ lang, onNavigate }: OverviewProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);

  const [query, setQuery] = useState('');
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
    }
  };

  const cell = (route: Route | null, label: string) =>
    route ? (
      <button
        type="button"
        className="ds-btn ds-btn--sm"
        aria-label={label}
        onClick={() => onNavigate(route)}
      >
        {t('overview.open')}
      </button>
    ) : (
      <span className="wf-chip">{t('overview.planned')}</span>
    );

  return (
    <div className="wf-overview">
      <section className="wf-panel wf-overview__hero">
        <div className="wf-overview__heading">
          <ShieldCheck aria-hidden="true" className="wf-overview__icon" />
          <h2 className="wf-overview__title">{t('overview.title')}</h2>
        </div>
        <p className="wf-overview__lead">{t('overview.lead')}</p>
        <p className="wf-detect__hint">{t('overview.privacy')}</p>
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
            <p className="wf-detect__hint" role="status">
              {t('search.empty')}
            </p>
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

      <section className="wf-panel" aria-labelledby="wf-overview-chain">
        <h3 id="wf-overview-chain" className="wf-study__h">
          {t('overview.chain.title')}
        </h3>
        <p className="wf-op__description">{t('overview.chain.desc')}</p>
        <div
          className="wf-table-wrap"
          role="region"
          aria-labelledby="wf-overview-chain"
          tabIndex={0}
        >
          <table className="wf-overview__table">
            <thead>
              <tr>
                <th scope="col">{t('overview.col.module')}</th>
                <th scope="col">{t('overview.col.guide')}</th>
                <th scope="col">{t('overview.col.tool')}</th>
                <th scope="col">{t('overview.col.lab')}</th>
                <th scope="col">{t('overview.col.sim')}</th>
                <th scope="col">{t('overview.col.assess')}</th>
              </tr>
            </thead>
            <tbody>
              {STUDY_MODULES.map((module) => {
                const title = translate(lang, `${module.i18nBase}.title`);
                const lab = module.labIds[0];
                const firstTool = module.toolIds[0];
                const toolTab = firstTool ? toolRouteFor(firstTool) : null;
                return (
                  <tr key={module.id}>
                    <th scope="row">{title}</th>
                    <td>
                      {cell(
                        { section: 'guide', item: module.id },
                        `${t('overview.col.guide')} — ${title}`,
                      )}
                    </td>
                    <td>
                      {cell(toolTab, `${t('overview.col.tool')} — ${title}`)}
                    </td>
                    <td>
                      {cell(
                        lab ? { section: 'labs', item: lab } : null,
                        `${t('overview.col.lab')} — ${title}`,
                      )}
                    </td>
                    <td>
                      {cell(
                        { section: 'simulations', item: module.simulationId },
                        `${t('overview.col.sim')} — ${title}`,
                      )}
                    </td>
                    <td>
                      {cell(
                        ASSESSMENT_BY_MODULE.has(module.id)
                          ? { section: 'assessment', item: module.id }
                          : null,
                        `${t('overview.col.assess')} — ${title}`,
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="wf-detect__hint">
          {t('overview.coverage', {
            modules: STUDY_MODULES.length,
            labs: LABS.length,
            sims: SIMULATIONS.reduce((n, s) => n + s.cases.length, 0),
            items: ASSESSMENT_ITEMS.length,
          })}
        </p>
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
    </div>
  );
}

/** Strumento della sezione Strumenti che copre un'operazione del catalogo. */
function toolRouteFor(opId: string): Route | null {
  const meta = OPERATION_BY_ID.get(opId);
  if (!meta) return null;
  // Gli ispettori (JWT, cookie, CSP, HTTP) e le codifiche si usano dal Workbench.
  return { section: 'tools', item: 'transform' };
}

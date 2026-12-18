import { useId, useMemo, useRef, useState } from 'react';
import { FlowPlayback } from './FlowPlayback.tsx';
import {
  buildFlowReport,
  buildFlowReportJson,
  DEFAULT_FLOW_CONFIG,
  diffFlow,
  evaluateFlow,
  FLOW_REQUEST_IDS,
  HARDENED_FLOW_CONFIG,
  type Confidence,
  type CorsMode,
  type CspMode,
  type FlowConfig,
  type FlowRequestId,
  type NotebookEntry,
  type WafMode,
} from '../lib/http-flow.ts';
import { SAME_SITE_SETTINGS, type SameSiteSetting } from '../lib/cookie-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';

type Tab = 'headers' | 'log' | 'compare' | 'notebook';
const TABS: readonly Tab[] = ['headers', 'log', 'compare', 'notebook'];
const MAX_NOTES = 30;
const MAX_NOTE_CHARS = 280;

export function HttpFlowLab({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [config, setConfig] = useState<FlowConfig>(DEFAULT_FLOW_CONFIG);
  const [requestId, setRequestId] = useState<FlowRequestId>('account');
  const [tab, setTab] = useState<Tab>('headers');
  const tabPrefix = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [entries, setEntries] = useState<NotebookEntry[]>([]);
  const [nextId, setNextId] = useState(1);
  const [draft, setDraft] = useState('');
  const [confidence, setConfidence] = useState<Confidence>('low');
  const [reportFormat, setReportFormat] = useState<'md' | 'json'>('md');

  const outcome = useMemo(
    () => evaluateFlow(config, requestId),
    [config, requestId],
  );
  const baseline = useMemo(
    () => evaluateFlow(DEFAULT_FLOW_CONFIG, requestId),
    [requestId],
  );
  const diff = useMemo(() => diffFlow(baseline, outcome), [baseline, outcome]);
  const diffCount =
    diff.headersAdded.length +
    diff.headersRemoved.length +
    diff.headersChanged.length +
    diff.observationsChanged.length +
    (diff.status ? 1 : 0);

  function patch(next: Partial<FlowConfig>) {
    setConfig((c) => ({ ...c, ...next }));
  }
  function addEntry(
    kind: 'fact' | 'hypothesis',
    text: string,
    evidenceId: string,
  ) {
    const clean = text.trim().slice(0, MAX_NOTE_CHARS);
    if (!clean || entries.length >= MAX_NOTES) return;
    setEntries((list) => [
      ...list,
      {
        id: nextId,
        kind,
        text: clean,
        evidenceId,
        confidence: kind === 'fact' ? 'high' : confidence,
      },
    ]);
    setNextId((n) => n + 1);
  }
  const report = buildFlowReport(entries, {
    title: t('lab.flow.rep.title'),
    scope: t('lab.flow.rep.scope'),
    facts: t('lab.flow.rep.facts'),
    hypotheses: t('lab.flow.rep.hypotheses'),
    none: t('lab.flow.rep.none'),
    limits: t('lab.flow.rep.limits'),
    scopeText: t('lab.flow.rep.scopeText'),
    limitsText: t('lab.flow.rep.limitsText'),
    confidence: t('lab.flow.rep.confidence'),
  });
  const reportJson = buildFlowReportJson(entries, {
    title: t('lab.flow.rep.title'),
    scopeText: t('lab.flow.rep.scopeText'),
    limitsText: t('lab.flow.rep.limitsText'),
  });
  const reportText = reportFormat === 'json' ? reportJson : report;
  const sel = (
    label: string,
    value: string,
    options: readonly string[],
    onChange: (v: string) => void,
    optLabel: (o: string) => string,
  ) => (
    <label className="wf-lab__select">
      <span>{label}</span>
      <select
        className="wf-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {optLabel(o)}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.flow.intro')}</p>

      <section className="wf-panel" aria-label={t('lab.flow.controls')}>
        <div className="wf-lab__actions">
          <button
            type="button"
            className="ds-btn"
            onClick={() => setConfig(DEFAULT_FLOW_CONFIG)}
          >
            {t('lab.flow.preset.weak')}
          </button>
          <button
            type="button"
            className="ds-btn"
            onClick={() => setConfig(HARDENED_FLOW_CONFIG)}
          >
            {t('lab.flow.preset.hardened')}
          </button>
        </div>
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.flow.cookie')}</legend>
          {(['secure', 'httpOnly'] as const).map((flag) => (
            <label key={flag} className="wf-lab__check">
              <input
                type="checkbox"
                checked={config.cookie[flag]}
                onChange={(e) =>
                  patch({
                    cookie: { ...config.cookie, [flag]: e.target.checked },
                  })
                }
              />
              {flag === 'secure' ? 'Secure' : 'HttpOnly'}
            </label>
          ))}
          {sel(
            'SameSite',
            config.cookie.sameSite,
            SAME_SITE_SETTINGS,
            (v) =>
              patch({
                cookie: { ...config.cookie, sameSite: v as SameSiteSetting },
              }),
            (o) => o,
          )}
        </fieldset>
        {sel(
          t('lab.flow.csp'),
          config.csp,
          ['none', 'weak', 'strict'],
          (v) => patch({ csp: v as CspMode }),
          (o) => t(`lab.flow.csp.${o}`),
        )}
        {sel(
          t('lab.flow.cors'),
          config.cors,
          ['none', 'reflect', 'allowlist'],
          (v) => patch({ cors: v as CorsMode }),
          (o) => t(`lab.flow.cors.${o}`),
        )}
        {sel(
          t('lab.flow.waf'),
          config.waf,
          ['off', 'detect', 'block'],
          (v) => patch({ waf: v as WafMode }),
          (o) => t(`lab.flow.waf.${o}`),
        )}
        <label className="wf-lab__check">
          <input
            type="checkbox"
            checked={config.escapeOutput}
            onChange={(e) => patch({ escapeOutput: e.target.checked })}
          />
          {t('lab.flow.escape')}
        </label>
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.flow.requests')}</legend>
          {FLOW_REQUEST_IDS.map((id) => (
            <label key={id} className="wf-lab__check">
              <input
                type="radio"
                name="flow-request"
                checked={requestId === id}
                onChange={() => setRequestId(id)}
              />
              {t(`lab.flow.req.${id}`)}
            </label>
          ))}
        </fieldset>

        <FlowPlayback
          key={JSON.stringify([config, requestId])}
          lang={lang}
          outcome={outcome}
        />

        <div className="wf-devtools">
          <div className="wf-devtools__chrome">
            <span className="wf-devtools__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wf-devtools__url">{outcome.request.url}</span>
            <span className="wf-devtools__tag">{t('lab.flow.sim')}</span>
          </div>
          <div
            className="wf-devtools__tabs"
            role="tablist"
            aria-label={t('lab.flow.panels')}
          >
            {TABS.map((id, index) => (
              <button
                key={id}
                type="button"
                role="tab"
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${tabPrefix}-${id}`}
                aria-controls={`${tabPrefix}-panel`}
                tabIndex={tab === id ? 0 : -1}
                aria-selected={tab === id}
                onKeyDown={(event) => {
                  const next =
                    event.key === 'ArrowRight'
                      ? (index + 1) % TABS.length
                      : event.key === 'ArrowLeft'
                        ? (index + TABS.length - 1) % TABS.length
                        : event.key === 'Home'
                          ? 0
                          : event.key === 'End'
                            ? TABS.length - 1
                            : -1;
                  const target = TABS[next];
                  if (!target) return;
                  event.preventDefault();
                  setTab(target);
                  tabRefs.current[next]?.focus();
                }}
                className={`wf-devtools__tab${tab === id ? ' is-active' : ''}`}
                onClick={() => setTab(id)}
              >
                {t(`lab.flow.tab.${id}`)}
                {id === 'compare' ? ` (${diffCount})` : ''}
                {id === 'notebook' ? ` (${entries.length})` : ''}
              </button>
            ))}
          </div>
          <div
            className="wf-devtools__panel"
            role="tabpanel"
            id={`${tabPrefix}-panel`}
            aria-labelledby={`${tabPrefix}-${tab}`}
            tabIndex={0}
          >
            {tab === 'headers' && (
              <>
                <h4 className="wf-devtools__heading">
                  {t('lab.flow.reqHeaders')} · {outcome.request.method}
                </h4>
                <dl className="wf-devtools__list">
                  {outcome.request.headers.map((h) => (
                    <div key={h.name}>
                      <dt className="wf-devtools__mono">{h.name}</dt>
                      <dd className="wf-devtools__mono">{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <h4 className="wf-devtools__heading">
                  {t('lab.flow.resHeaders')} · HTTP {outcome.response.status}
                </h4>
                <dl className="wf-devtools__list">
                  {outcome.response.headers.map((h) => (
                    <div key={h.name}>
                      <dt className="wf-devtools__mono">{h.name}</dt>
                      <dd className="wf-devtools__mono">{h.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {tab === 'log' && (
              <ol className="wf-flow-log" aria-label={t('lab.flow.tab.log')}>
                {outcome.logs.map((log) => (
                  <li key={log.time}>
                    <dl>
                      <div>
                        <dt>UTC</dt>
                        <dd className="wf-devtools__mono">{log.time}</dd>
                      </div>
                      <div>
                        <dt>{t('lab.flow.actor')}</dt>
                        <dd>{t(`lab.flow.node.${log.actor}`)}</dd>
                      </div>
                      <div>
                        <dt>{t('lab.flow.event')}</dt>
                        <dd>{t(`lab.flow.log.${log.code}`)}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ol>
            )}
            {tab === 'compare' && (
              <div role="status">
                <p>{t('lab.flow.cmp.intro')}</p>
                {diffCount === 0 && (
                  <p className="wf-devtools__empty">{t('lab.flow.cmp.same')}</p>
                )}
                {diff.status && (
                  <p>
                    {t('lab.flow.cmp.status')}: {diff.status.before} →{' '}
                    {diff.status.after}
                  </p>
                )}
                <ul>
                  {diff.headersAdded.map((h) => (
                    <li key={`a${h.name}`}>
                      + {h.name}: {h.value}
                    </li>
                  ))}
                  {diff.headersRemoved.map((h) => (
                    <li key={`r${h.name}`}>
                      − {h.name}: {h.value}
                    </li>
                  ))}
                  {diff.headersChanged.map((h) => (
                    <li key={`c${h.name}`}>
                      ~ {h.name}: {h.before} → {h.after}
                    </li>
                  ))}
                  {diff.observationsChanged.map((o) => (
                    <li key={`o${o.id}`}>
                      {o.before ? t(`lab.flow.obs.${o.before}`) : '—'} →{' '}
                      {o.after ? t(`lab.flow.obs.${o.after}`) : '—'}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tab === 'notebook' && (
              <div>
                <h4 className="wf-devtools__heading">{t('lab.flow.nb.hyp')}</h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addEntry('hypothesis', draft, '');
                    setDraft('');
                  }}
                >
                  <label className="wf-lab__select">
                    <span>{t('lab.flow.nb.text')}</span>
                    <input
                      className="wf-input"
                      value={draft}
                      maxLength={MAX_NOTE_CHARS}
                      onChange={(e) => setDraft(e.target.value)}
                    />
                  </label>
                  {sel(
                    t('lab.flow.nb.confidence'),
                    confidence,
                    ['low', 'medium', 'high'],
                    (v) => setConfidence(v as Confidence),
                    (o) => t(`lab.flow.conf.${o}`),
                  )}
                  <button
                    type="submit"
                    className="ds-btn"
                    disabled={!draft.trim()}
                  >
                    {t('lab.flow.nb.add')}
                  </button>
                </form>
                {entries.length === 0 && (
                  <p className="wf-devtools__empty">{t('lab.flow.nb.empty')}</p>
                )}
                <ul className="wf-evidence">
                  {entries.map((e) => (
                    <li key={e.id}>
                      <span className="wf-evidence__text">
                        <strong>{t(`lab.flow.nb.${e.kind}`)}</strong>: {e.text}
                        {e.evidenceId && <code> [{e.evidenceId}]</code>} ·{' '}
                        {t(`lab.flow.conf.${e.confidence}`)}
                      </span>
                      <button
                        type="button"
                        className="ds-btn"
                        aria-label={`${t('lab.flow.nb.remove')}: ${e.text}`}
                        onClick={() =>
                          setEntries((l) => l.filter((x) => x.id !== e.id))
                        }
                      >
                        {t('lab.flow.nb.remove')}
                      </button>
                    </li>
                  ))}
                </ul>
                <h4 className="wf-devtools__heading">
                  {t('lab.flow.rep.preview')}
                </h4>
                <fieldset className="wf-lab__controls">
                  <legend>{t('lab.flow.rep.format')}</legend>
                  {(['md', 'json'] as const).map((fmt) => (
                    <label key={fmt} className="wf-lab__check">
                      <input
                        type="radio"
                        name="flow-report-format"
                        checked={reportFormat === fmt}
                        onChange={() => setReportFormat(fmt)}
                      />
                      {t(`lab.flow.rep.format.${fmt}`)}
                    </label>
                  ))}
                </fieldset>
                <pre className="wf-output wf-lab__header">
                  <code data-format={reportFormat}>{reportText}</code>
                </pre>
                <button
                  type="button"
                  className="ds-btn"
                  onClick={() =>
                    void navigator.clipboard?.writeText(reportText)
                  }
                >
                  {t('lab.flow.rep.copy')}
                </button>
              </div>
            )}
            <p className="wf-devtools__inert">{t('lab.flow.inert')}</p>
          </div>
        </div>
      </section>

      <section className="wf-panel">
        <h3>{t('lab.flow.evidence')}</h3>
        {outcome.observations.length === 0 && (
          <p className="wf-devtools__empty">{t('lab.flow.noEvidence')}</p>
        )}
        <ul className="wf-evidence">
          {outcome.observations.map((o) => (
            <li key={o.id}>
              <span className="wf-evidence__text">
                {t(`lab.flow.obs.${o.code}`)} <code>[{o.id}]</code>
              </span>
              <button
                type="button"
                className="ds-btn"
                disabled={entries.some(
                  (e) => e.evidenceId === o.id && e.kind === 'fact',
                )}
                onClick={() =>
                  addEntry('fact', t(`lab.flow.obs.${o.code}`), o.id)
                }
              >
                {t('lab.flow.nb.addFact')}
              </button>
            </li>
          ))}
        </ul>
        <p>{t('lab.flow.limit')}</p>
      </section>
    </div>
  );
}

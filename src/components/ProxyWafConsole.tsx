import { useState } from 'react';
import {
  AUTH_STATES,
  PROXY_METHODS,
  PROXY_PRESETS,
  WAF_MODES,
  evaluateProxy,
  type AuthState,
  type ProxyMethod,
  type ProxyRequest,
  type WafMode,
} from '../lib/proxy-waf.ts';
import { translate, type Lang } from '../i18n/index.ts';

const PATHS: ProxyRequest['path'][] = ['/search', '/admin'];

/**
 * Intercepting Proxy & WAF console (closed model). Edit a synthetic request,
 * choose a WAF mode, and see the real signature engine inspect the raw or
 * normalised request, then the simulated server route what gets through.
 * Nothing is sent; there is no server.
 */
export function ProxyWafConsole({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [req, setReq] = useState<ProxyRequest>(PROXY_PRESETS[1]!.request);
  const [mode, setMode] = useState<WafMode>('naive');
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const result = evaluateProxy(req, mode);
  const verdict = result.blocked
    ? 'blocked'
    : result.bypass
      ? 'bypass'
      : 'allowed';
  const touch = () => setChecked(false);
  const patch = (p: Partial<ProxyRequest>) => {
    setReq((r) => ({ ...r, ...p }));
    touch();
  };

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.proxy.intro')}</p>

      <section
        className="wf-panel wf-lab__controls"
        aria-label={t('lab.proxy.presets')}
      >
        <span>{t('lab.proxy.presets')}</span>
        {PROXY_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="ds-btn"
            onClick={() => {
              setReq(p.request);
              touch();
            }}
          >
            {t(`lab.proxy.preset.${p.id}`)}
          </button>
        ))}
        <span className="wf-chip">{t('lab.proxy.sim')}</span>
      </section>

      <section className="wf-panel" aria-labelledby="wf-proxy-req">
        <h3 id="wf-proxy-req" className="wf-study__h">
          {t('lab.proxy.request')}
        </h3>
        <div className="wf-lab__controls">
          <label className="wf-lab__select">
            <span>{t('lab.proxy.method')}</span>
            <select
              className="wf-select"
              value={req.method}
              onChange={(e) => patch({ method: e.target.value as ProxyMethod })}
            >
              {PROXY_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="wf-lab__select">
            <span>{t('lab.proxy.path')}</span>
            <select
              className="wf-select"
              value={req.path}
              onChange={(e) =>
                patch({ path: e.target.value as ProxyRequest['path'] })
              }
            >
              {PATHS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label className="wf-lab__select">
            <span>{t('lab.proxy.auth')}</span>
            <select
              className="wf-select"
              value={req.auth}
              onChange={(e) => patch({ auth: e.target.value as AuthState })}
            >
              {AUTH_STATES.map((a) => (
                <option key={a} value={a}>
                  {t(`lab.proxy.auth.${a}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="wf-lab__select">
            <span>{t('lab.proxy.wafmode')}</span>
            <select
              className="wf-select"
              value={mode}
              onChange={(e) => {
                setMode(e.target.value as WafMode);
                touch();
              }}
            >
              {WAF_MODES.map((m) => (
                <option key={m} value={m}>
                  {t(`lab.proxy.mode.${m}`)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="wf-lab__select wf-proxy__query">
          <span>{t('lab.proxy.query')}</span>
          <input
            className="wf-select"
            type="text"
            value={req.query}
            onChange={(e) => patch({ query: e.target.value })}
            spellCheck={false}
          />
        </label>
        <pre className="wf-output wf-lab__header">
          <code>
            {req.method} {req.path}?q={req.query}
          </code>
        </pre>
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.proxy.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="proxy-prediction"
                checked={guess === value}
                onChange={() => {
                  setGuess(value);
                  touch();
                }}
              />
              {t(value ? 'lab.yes' : 'lab.no')}
            </label>
          ))}
        </fieldset>
        <div className="wf-lab__actions">
          <button
            type="button"
            className="ds-btn ds-btn-primary"
            disabled={guess === null}
            onClick={() => setChecked(true)}
          >
            {t('lab.cookie.check')}
          </button>
          <button
            type="button"
            className="ds-btn"
            onClick={() => {
              setReq(PROXY_PRESETS[1]!.request);
              setMode('naive');
              setGuess(null);
              setChecked(false);
            }}
          >
            {t('lab.cookie.reset')}
          </button>
        </div>

        {checked && (
          <div role="status" data-verdict={verdict} className="wf-websec__out">
            <strong>
              {t(
                guess === result.blocked
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>
              <span>{t('lab.proxy.inspected')}</span>{' '}
              <code>{result.inspected || '—'}</code>
            </p>
            <p>
              <span>{t('lab.proxy.matched')}</span>{' '}
              {result.matched.length === 0 ? (
                <span>{t('lab.proxy.nomatch')}</span>
              ) : (
                result.matched.map((id) => (
                  <span key={id} className="wf-chip">
                    {id}
                  </span>
                ))
              )}
            </p>
            <p>
              <span
                className={
                  result.bypass || result.sinkReached
                    ? 'wf-verdict wf-verdict--danger'
                    : 'wf-verdict wf-verdict--ok'
                }
              >
                {result.status} · {t(`lab.proxy.verdict.${verdict}`)}
              </span>
            </p>
            <p>{t(`lab.proxy.reason.${result.reason}`)}</p>
            {result.bypass && (
              <p data-flag="bypass" className="wf-verdict wf-verdict--danger">
                {t('lab.proxy.flag.bypass')}
              </p>
            )}
            {result.falsePositive && (
              <p data-flag="fp">{t('lab.proxy.flag.fp')}</p>
            )}
            {result.sinkReached && (
              <p data-flag="sink">{t('lab.proxy.flag.sink')}</p>
            )}
          </div>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-proxy-debrief">
        <h3 id="wf-proxy-debrief" className="wf-study__h">
          {t('lab.proxy.debrief')}
        </h3>
        <h4 className="wf-study__h">{t('lab.proxy.debrief.observed')}</h4>
        <ul>
          <li>{t('lab.proxy.observed.o1')}</li>
          <li>{t('lab.proxy.observed.o2')}</li>
          <li>{t('lab.proxy.observed.o3')}</li>
        </ul>
        <h4 className="wf-study__h">{t('lab.proxy.debrief.cannot')}</h4>
        <ul>
          <li>{t('lab.proxy.cannot.c1')}</li>
          <li>{t('lab.proxy.cannot.c2')}</li>
          <li>{t('lab.proxy.cannot.c3')}</li>
        </ul>
        <p>{t('lab.proxy.limit')}</p>
      </section>
    </div>
  );
}

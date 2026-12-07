import { useState } from 'react';
import { evaluateHttpLab, type HostMode } from '../lib/http-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';

export function HttpLab({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (route: Route) => void;
}) {
  const t = (key: string) => translate(lang, key);
  const [host, setHost] = useState<HostMode>('single');
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);
  const outcome = evaluateHttpLab(host);
  function resetPrediction() {
    setGuess(null);
    setChecked(false);
  }

  // Presentational parse of the synthetic request for the DevTools view.
  // No engine change: the raw request stays the single source of truth.
  const lines = outcome.input.split('\n');
  const [method = 'GET', path = '/'] = (lines[0] ?? '').split(' ');
  const headers = lines
    .slice(1)
    .map((line) => {
      const idx = line.indexOf(':');
      return idx === -1
        ? { name: line.trim(), value: '' }
        : {
            name: line.slice(0, idx).trim(),
            value: line.slice(idx + 1).trim(),
          };
    })
    .filter((h) => h.name.length > 0);
  const firstHost = headers.find((h) => h.name.toLowerCase() === 'host');
  const requestUrl = firstHost
    ? `https://${firstHost.value}${path}`
    : t('lab.http.dt.noHost');
  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.http.intro')}</p>
      <section className="wf-panel">
        <label className="wf-lab__select">
          <span>{t('lab.http.host')}</span>
          <select
            className="wf-select"
            value={host}
            onChange={(event) => {
              setHost(event.target.value as HostMode);
              resetPrediction();
            }}
          >
            {(['single', 'missing', 'duplicate'] as const).map((mode) => (
              <option key={mode} value={mode}>
                {t('lab.http.' + mode)}
              </option>
            ))}
          </select>
        </label>
        {/* Browser DevTools "Network → Headers" mockup: inspecting a request's
            headers is exactly what DevTools shows, so the frame is honest. */}
        <div
          className="wf-devtools"
          role="group"
          aria-label={t('lab.http.dt.title')}
        >
          <div className="wf-devtools__chrome">
            <span className="wf-devtools__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wf-devtools__url">{requestUrl}</span>
            <span className="wf-devtools__tag">{t('lab.http.dt.sim')}</span>
          </div>
          <div className="wf-devtools__tabs" aria-hidden="true">
            <span className="wf-devtools__tab is-active">
              {t('lab.http.dt.network')}
            </span>
          </div>
          <div className="wf-devtools__panel">
            <h4 className="wf-devtools__heading">{t('lab.http.dt.general')}</h4>
            <dl className="wf-devtools__list">
              <div>
                <dt>{t('lab.http.dt.requestUrl')}</dt>
                <dd className="wf-devtools__mono">{requestUrl}</dd>
              </div>
              <div>
                <dt>{t('lab.http.dt.requestMethod')}</dt>
                <dd className="wf-devtools__mono">{method}</dd>
              </div>
            </dl>
            <h4 className="wf-devtools__heading">
              {t('lab.http.dt.requestHeaders')}
            </h4>
            {headers.length > 0 ? (
              <dl className="wf-devtools__list">
                {headers.map((h, i) => (
                  <div key={i}>
                    <dt className="wf-devtools__mono">{h.name}</dt>
                    <dd className="wf-devtools__mono">{h.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="wf-devtools__empty">{t('lab.http.dt.noHost')}</p>
            )}
            <p className="wf-devtools__inert">{t('lab.http.dt.inert')}</p>
          </div>
        </div>
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.http.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="http-prediction"
                checked={guess === value}
                onChange={() => {
                  setGuess(value);
                  setChecked(false);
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
              setHost('single');
              resetPrediction();
            }}
          >
            {t('lab.cookie.reset')}
          </button>
        </div>
        {checked && (
          <div role="status">
            <strong>
              {t(
                guess === outcome.flagged
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>{t(outcome.warning ?? 'lab.http.noWarning')}</p>
            <p>{t('lab.http.limit')}</p>
          </div>
        )}
      </section>
      <section className="wf-panel wf-lab__links">
        {(['guide', 'simulations', 'assessment'] as const).map((section, i) => (
          <button
            key={section}
            type="button"
            className="ds-btn"
            onClick={() => onNavigate({ section, item: 'http' })}
          >
            {t(['lab.openGuide', 'lab.openSim', 'lab.openAssess'][i]!)}
          </button>
        ))}
      </section>
    </div>
  );
}

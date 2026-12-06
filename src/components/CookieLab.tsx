import { useState } from 'react';
import {
  COOKIE_FACTS,
  COOKIE_PRESETS,
  DEFAULT_COOKIE_CONFIG,
  SAME_SITE_SETTINGS,
  evaluateCookie,
  type CookieFactId,
  type CookieLabConfig,
  type SameSiteSetting,
} from '../lib/cookie-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';

interface CookieLabProps {
  lang: Lang;
  onNavigate: (route: Route) => void;
}

type Predictions = Partial<Record<CookieFactId, boolean>>;

const TOGGLES = ['secure', 'httpOnly', 'hostPrefix', 'domain'] as const;

/**
 * Laboratorio Cookie: un solo concetto (cosa cambia ogni attributo di `Set-Cookie`).
 * Flusso: configura → prevedi → verifica → confronta, con reset. Il comportamento
 * mostrato è calcolato da `evaluateCookie`, che costruisce l'header e lo rilegge con il
 * parser reale; nessun risultato è scritto a mano e nessun dato esce dal browser.
 */
export function CookieLab({ lang, onNavigate }: CookieLabProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);
  const [config, setConfig] = useState<CookieLabConfig>(DEFAULT_COOKIE_CONFIG);
  const [predictions, setPredictions] = useState<Predictions>({});
  const [checked, setChecked] = useState(false);

  const outcome = evaluateCookie(config);
  const complete = COOKIE_FACTS.every((id) => predictions[id] !== undefined);

  // Presentational cookie attributes for the DevTools "Application -> Cookies"
  // table. Mirrors buildSetCookie in the engine; no behavior is decided here.
  const cookie = {
    name: config.hostPrefix ? '__Host-sid' : 'sid',
    value: 'demo-session-0001',
    domain: config.domain ? 'example.test' : t('lab.cookie.dt.hostOnly'),
    path: '/',
    httpOnly: config.httpOnly,
    secure: config.secure,
    sameSite: config.sameSite === 'unset' ? '—' : config.sameSite,
  };

  function change(next: CookieLabConfig) {
    setConfig(next);
    setChecked(false);
  }

  function reset() {
    setConfig(DEFAULT_COOKIE_CONFIG);
    setPredictions({});
    setChecked(false);
  }

  const score = COOKIE_FACTS.filter(
    (id) =>
      predictions[id] === outcome.facts.find((fact) => fact.id === id)?.value,
  ).length;

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.intro')}</p>

      <section className="wf-panel" aria-labelledby="wf-lab-cookie-config">
        <h3 id="wf-lab-cookie-config" className="wf-study__h">
          {t('lab.cookie.configure')}
        </h3>

        <div className="wf-lab__presets">
          <span className="wf-panel__label">{t('lab.cookie.presets')}</span>
          {(['weak', 'hardened'] as const).map((name) => (
            <button
              key={name}
              type="button"
              className="ds-btn ds-btn--sm"
              onClick={() => change(COOKIE_PRESETS[name])}
            >
              {t(`lab.cookie.preset.${name}`)}
            </button>
          ))}
        </div>

        <div className="wf-lab__controls">
          {TOGGLES.map((name) => (
            <label key={name} className="wf-lab__check">
              <input
                type="checkbox"
                checked={config[name]}
                onChange={(event) =>
                  change({ ...config, [name]: event.target.checked })
                }
              />
              <span>{t(`lab.cookie.${name}`)}</span>
            </label>
          ))}
          <label className="wf-lab__select">
            <span>{t('lab.cookie.sameSite')}</span>
            <select
              className="wf-select wf-select--compact"
              value={config.sameSite}
              onChange={(event) =>
                change({
                  ...config,
                  sameSite: event.target.value as SameSiteSetting,
                })
              }
            >
              {SAME_SITE_SETTINGS.map((value) => (
                <option key={value} value={value}>
                  {t(`lab.cookie.sameSite.${value}`)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <span className="wf-panel__label">{t('lab.cookie.header')}</span>
        <pre
          className="wf-output wf-lab__header"
          aria-label={t('lab.cookie.header')}
        >
          <code>Set-Cookie: {outcome.header}</code>
        </pre>

        {/* Browser DevTools "Application -> Cookies" mockup: the stored cookie
            and its attributes, exactly where a browser surfaces them. */}
        <div
          className="wf-devtools"
          role="group"
          aria-label={t('lab.cookie.dt.title')}
        >
          <div className="wf-devtools__chrome">
            <span className="wf-devtools__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wf-devtools__name">
              {t('lab.cookie.dt.title')}
            </span>
            <span className="wf-devtools__tag">{t('lab.cookie.dt.sim')}</span>
          </div>
          <div className="wf-devtools__tabs" aria-hidden="true">
            <span className="wf-devtools__tab is-active">
              {t('lab.cookie.dt.cookies')}
            </span>
          </div>
          <div className="wf-devtools__panel">
            {outcome.accepted ? (
              <div
                className="wf-devtools__scroll"
                role="region"
                aria-label={t('lab.cookie.dt.cookies')}
                tabIndex={0}
              >
                <table className="wf-devtools__table">
                  <thead>
                    <tr>
                      <th scope="col">{t('lab.cookie.dt.name')}</th>
                      <th scope="col">{t('lab.cookie.dt.value')}</th>
                      <th scope="col">{t('lab.cookie.dt.domain')}</th>
                      <th scope="col">{t('lab.cookie.dt.path')}</th>
                      <th scope="col">HttpOnly</th>
                      <th scope="col">Secure</th>
                      <th scope="col">SameSite</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="wf-devtools__mono">{cookie.name}</td>
                      <td className="wf-devtools__mono">{cookie.value}</td>
                      <td className="wf-devtools__mono">{cookie.domain}</td>
                      <td className="wf-devtools__mono">{cookie.path}</td>
                      <td>{cookie.httpOnly ? '✓' : '—'}</td>
                      <td>{cookie.secure ? '✓' : '—'}</td>
                      <td className="wf-devtools__mono">{cookie.sameSite}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="wf-devtools__empty">
                {t('lab.cookie.dt.rejected')}
              </p>
            )}
            <p className="wf-devtools__inert">{t('lab.cookie.dt.inert')}</p>
          </div>
        </div>

        {!outcome.accepted && outcome.rejection && (
          <p className="wf-lab__rejected" role="status">
            {t(`lab.cookie.rejected.${outcome.rejection}`)}
          </p>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-lab-cookie-predict">
        <h3 id="wf-lab-cookie-predict" className="wf-study__h">
          {t('lab.cookie.predict')}
        </h3>
        {COOKIE_FACTS.map((id) => (
          <fieldset key={id} className="wf-lab__question">
            <legend>{t(`lab.cookie.fact.${id}`)}</legend>
            {([true, false] as const).map((answer) => (
              <label key={String(answer)} className="wf-lab__radio">
                <input
                  type="radio"
                  name={`wf-lab-cookie-${id}`}
                  checked={predictions[id] === answer}
                  onChange={() => {
                    setPredictions({ ...predictions, [id]: answer });
                    setChecked(false);
                  }}
                />
                <span>{answer ? t('lab.yes') : t('lab.no')}</span>
              </label>
            ))}
          </fieldset>
        ))}
        <div className="wf-lab__actions">
          <button
            type="button"
            className="ds-btn ds-btn-primary"
            disabled={!complete}
            onClick={() => setChecked(true)}
          >
            {t('lab.cookie.check')}
          </button>
          <button type="button" className="ds-btn" onClick={reset}>
            {t('lab.cookie.reset')}
          </button>
          {!complete && (
            <span className="wf-detect__hint">{t('lab.cookie.needAll')}</span>
          )}
        </div>
      </section>

      {checked && (
        <section
          className="wf-panel"
          aria-labelledby="wf-lab-cookie-result"
          aria-live="polite"
        >
          <h3 id="wf-lab-cookie-result" className="wf-study__h">
            {t('lab.cookie.result')}
          </h3>
          <p className="wf-op__description">
            {t('lab.cookie.score', { ok: score, n: COOKIE_FACTS.length })}
          </p>
          <ul className="wf-lab__results">
            {outcome.facts.map((fact) => {
              const guess = predictions[fact.id];
              const ok = guess === fact.value;
              return (
                <li key={fact.id} className="wf-lab__result">
                  <strong>{t(`lab.cookie.fact.${fact.id}`)}</strong>
                  <span className="wf-lab__verdict">
                    {t('lab.cookie.yourGuess')}:{' '}
                    {guess ? t('lab.yes') : t('lab.no')} ·{' '}
                    {t('lab.cookie.expected')}:{' '}
                    {fact.value ? t('lab.yes') : t('lab.no')} ·{' '}
                    <span className="wf-chip">
                      {ok ? t('lab.cookie.match') : t('lab.cookie.mismatch')}
                    </span>
                  </span>
                  <span className="wf-op__description">
                    {t(`lab.cookie.reason.${fact.reason}`)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="wf-panel wf-lab__links">
        <button
          type="button"
          className="ds-btn"
          onClick={() => onNavigate({ section: 'guide', item: 'cookie' })}
        >
          {t('lab.openGuide')}
        </button>
        <button
          type="button"
          className="ds-btn"
          onClick={() => onNavigate({ section: 'simulations', item: 'cookie' })}
        >
          {t('lab.openSim')}
        </button>
        <button
          type="button"
          className="ds-btn"
          onClick={() => onNavigate({ section: 'assessment', item: 'cookie' })}
        >
          {t('lab.openAssess')}
        </button>
      </section>

      <p className="wf-sim__note" role="note">
        {t('lab.cookie.note')}
      </p>
    </div>
  );
}

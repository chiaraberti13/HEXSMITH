import { useState } from 'react';
import {
  CSRF_DEFENSES,
  CSRF_ORIGINS,
  CSRF_VECTORS,
  evaluateCsrf,
  requestLine,
  type CsrfDefense,
  type CsrfOrigin,
  type CsrfVector,
} from '../lib/websec-csrf.ts';
import { translate, type Lang } from '../i18n/index.ts';

const INITIAL = {
  origin: 'cross-site' as CsrfOrigin,
  vector: 'form-post' as CsrfVector,
  defense: 'none' as CsrfDefense,
};

/**
 * Web Security Lab — CSRF (closed model). Models browser cookie rules and the
 * server anti-CSRF check to decide whether a forged cross-site request is
 * honoured with the victim's authority. Nothing is sent; there is no server.
 */
export function CsrfLab({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [origin, setOrigin] = useState<CsrfOrigin>(INITIAL.origin);
  const [vector, setVector] = useState<CsrfVector>(INITIAL.vector);
  const [defense, setDefense] = useState<CsrfDefense>(INITIAL.defense);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const result = evaluateCsrf(origin, vector, defense);
  const verdict = result.vulnerable
    ? 'vuln'
    : result.reason === 'legit-same-site'
      ? 'legit'
      : 'safe';
  const touch = () => setChecked(false);

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.csrf.intro')}</p>

      <section className="wf-panel wf-lab__controls">
        <label className="wf-lab__select">
          <span>{t('lab.csrf.origin')}</span>
          <select
            className="wf-select"
            value={origin}
            onChange={(e) => {
              setOrigin(e.target.value as CsrfOrigin);
              touch();
            }}
          >
            {CSRF_ORIGINS.map((o) => (
              <option key={o} value={o}>
                {t(`lab.csrf.origin.${o}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.csrf.vector')}</span>
          <select
            className="wf-select"
            value={vector}
            onChange={(e) => {
              setVector(e.target.value as CsrfVector);
              touch();
            }}
          >
            {CSRF_VECTORS.map((v) => (
              <option key={v} value={v}>
                {t(`lab.csrf.vector.${v}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.csrf.defense')}</span>
          <select
            className="wf-select"
            value={defense}
            onChange={(e) => {
              setDefense(e.target.value as CsrfDefense);
              touch();
            }}
          >
            {CSRF_DEFENSES.map((d) => (
              <option key={d} value={d}>
                {t(`lab.csrf.def.${d}`)}
              </option>
            ))}
          </select>
        </label>
        <span className="wf-chip">{t('lab.csrf.sim')}</span>
      </section>

      <section className="wf-panel" aria-labelledby="wf-csrf-req">
        <h3 id="wf-csrf-req" className="wf-study__h">
          {t('lab.csrf.request')}
        </h3>
        <pre className="wf-output wf-lab__header">
          <code>{requestLine(vector)}</code>
        </pre>
        <dl className="wf-artifact__facts">
          <div>
            <dt>{t('lab.csrf.cookie')}</dt>
            <dd>{t(result.cookieAttached ? 'lab.yes' : 'lab.no')}</dd>
          </div>
          <div>
            <dt>{t('lab.csrf.accepts')}</dt>
            <dd>{t(result.serverAccepts ? 'lab.yes' : 'lab.no')}</dd>
          </div>
        </dl>
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.csrf.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="csrf-prediction"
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
              setOrigin(INITIAL.origin);
              setVector(INITIAL.vector);
              setDefense(INITIAL.defense);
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
                guess === result.honored
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>
              <span
                className={
                  result.vulnerable
                    ? 'wf-verdict wf-verdict--danger'
                    : 'wf-verdict wf-verdict--ok'
                }
              >
                {t(`lab.csrf.verdict.${verdict}`)}
              </span>
            </p>
            <p>{t(`lab.csrf.reason.${result.reason}`)}</p>
            <p data-appropriate={String(result.appropriate)}>
              {t(
                result.appropriate
                  ? 'lab.csrf.appropriate.yes'
                  : 'lab.csrf.appropriate.no',
              )}
            </p>
            <p className="wf-websec__reco">
              <span>{t('lab.csrf.reco')}</span>{' '}
              {result.recommended.map((d) => (
                <span key={d} className="wf-chip">
                  {t(`lab.csrf.def.${d}`)}
                </span>
              ))}
            </p>
          </div>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-csrf-debrief">
        <h3 id="wf-csrf-debrief" className="wf-study__h">
          {t('lab.csrf.debrief')}
        </h3>
        <h4 className="wf-study__h">{t('lab.csrf.debrief.observed')}</h4>
        <ul>
          <li>{t('lab.csrf.observed.o1')}</li>
          <li>{t('lab.csrf.observed.o2')}</li>
          <li>{t('lab.csrf.observed.o3')}</li>
        </ul>
        <h4 className="wf-study__h">{t('lab.csrf.debrief.cannot')}</h4>
        <ul>
          <li>{t('lab.csrf.cannot.c1')}</li>
          <li>{t('lab.csrf.cannot.c2')}</li>
          <li>{t('lab.csrf.cannot.c3')}</li>
        </ul>
        <p>{t('lab.csrf.limit')}</p>
      </section>
    </div>
  );
}

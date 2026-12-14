import { useState } from 'react';
import {
  XSS_CONTEXTS,
  XSS_DEFENSES,
  XSS_PAYLOADS,
  evaluateXss,
  type XssContext,
  type XssDefense,
} from '../lib/websec-xss.ts';
import { translate, type Lang } from '../i18n/index.ts';

const INITIAL = {
  context: 'html' as XssContext,
  defense: 'none' as XssDefense,
  payload: 'script',
};

/**
 * Web Security Lab — reflected XSS (closed model). Real output encoders applied
 * to synthetic payloads; the verdict is computed on the real transformed
 * output, per context. Nothing executes, nothing leaves the browser.
 */
export function WebSecLab({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [context, setContext] = useState<XssContext>(INITIAL.context);
  const [defense, setDefense] = useState<XssDefense>(INITIAL.defense);
  const [payload, setPayload] = useState(INITIAL.payload);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const result = evaluateXss(context, defense, payload);
  const verdict = result.executes ? 'exec' : 'safe';
  const touch = () => setChecked(false);

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.websec.intro')}</p>

      <section className="wf-panel wf-lab__controls">
        <label className="wf-lab__select">
          <span>{t('lab.websec.context')}</span>
          <select
            className="wf-select"
            value={context}
            onChange={(e) => {
              setContext(e.target.value as XssContext);
              touch();
            }}
          >
            {XSS_CONTEXTS.map((c) => (
              <option key={c} value={c}>
                {t(`lab.websec.ctx.${c}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.websec.payload')}</span>
          <select
            className="wf-select"
            value={payload}
            onChange={(e) => {
              setPayload(e.target.value);
              touch();
            }}
          >
            {XSS_PAYLOADS.map((p) => (
              <option key={p.id} value={p.id}>
                {t(`lab.websec.pl.${p.id}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.websec.defense')}</span>
          <select
            className="wf-select"
            value={defense}
            onChange={(e) => {
              setDefense(e.target.value as XssDefense);
              touch();
            }}
          >
            {XSS_DEFENSES.map((d) => (
              <option key={d} value={d}>
                {t(`lab.websec.def.${d}`)}
              </option>
            ))}
          </select>
        </label>
        <span className="wf-chip">{t('lab.websec.sim')}</span>
      </section>

      <section className="wf-panel" aria-labelledby="wf-websec-src">
        <h3 id="wf-websec-src" className="wf-study__h">
          {t('lab.websec.rendered')}
        </h3>
        <p className="wf-artifact__note">
          <code>{XSS_PAYLOADS.find((p) => p.id === payload)?.value}</code>
        </p>
        <pre className="wf-output wf-lab__header">
          <code>{result.rendered}</code>
        </pre>
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.websec.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="websec-prediction"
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
              setContext(INITIAL.context);
              setDefense(INITIAL.defense);
              setPayload(INITIAL.payload);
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
                guess === result.executes
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>
              <span
                className={
                  result.executes
                    ? 'wf-verdict wf-verdict--danger'
                    : 'wf-verdict wf-verdict--ok'
                }
              >
                {t(
                  result.executes
                    ? 'lab.websec.verdict.exec'
                    : 'lab.websec.verdict.safe',
                )}
              </span>
            </p>
            <p>{t(`lab.websec.reason.${result.reason}`)}</p>
            <p data-appropriate={String(result.appropriate)}>
              {t(
                result.appropriate
                  ? 'lab.websec.appropriate.yes'
                  : 'lab.websec.appropriate.no',
              )}
            </p>
            <p className="wf-websec__reco">
              <span>{t('lab.websec.reco')}</span>{' '}
              {result.recommended.map((d) => (
                <span key={d} className="wf-chip">
                  {t(`lab.websec.def.${d}`)}
                </span>
              ))}
            </p>
          </div>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-websec-debrief">
        <h3 id="wf-websec-debrief" className="wf-study__h">
          {t('lab.websec.debrief')}
        </h3>
        <h4 className="wf-study__h">{t('lab.websec.debrief.observed')}</h4>
        <ul>
          <li>{t('lab.websec.observed.o1')}</li>
          <li>{t('lab.websec.observed.o2')}</li>
          <li>{t('lab.websec.observed.o3')}</li>
        </ul>
        <h4 className="wf-study__h">{t('lab.websec.debrief.cannot')}</h4>
        <ul>
          <li>{t('lab.websec.cannot.c1')}</li>
          <li>{t('lab.websec.cannot.c2')}</li>
          <li>{t('lab.websec.cannot.c3')}</li>
        </ul>
        <p>{t('lab.websec.limit')}</p>
      </section>
    </div>
  );
}

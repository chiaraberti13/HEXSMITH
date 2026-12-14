import { useState } from 'react';
import {
  SQLI_CONTEXTS,
  SQLI_DEFENSES,
  SQLI_PAYLOADS,
  evaluateSqli,
  type SqliContext,
  type SqliDefense,
} from '../lib/websec-sqli.ts';
import { translate, type Lang } from '../i18n/index.ts';

const INITIAL = {
  context: 'string' as SqliContext,
  defense: 'none' as SqliDefense,
  payload: 'tautology',
};

function firstPayloadOf(context: SqliContext): string {
  return SQLI_PAYLOADS.find((p) => p.context === context)!.id;
}

/**
 * Web Security Lab — SQL injection (closed model). A real SQL tokenizer decides
 * whether the synthetic value changed the query structure; a parameterised
 * query binds it as data. Nothing runs against a database.
 */
export function SqliLab({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [context, setContext] = useState<SqliContext>(INITIAL.context);
  const [defense, setDefense] = useState<SqliDefense>(INITIAL.defense);
  const [payload, setPayload] = useState(INITIAL.payload);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const payloads = SQLI_PAYLOADS.filter((p) => p.context === context);
  const result = evaluateSqli(context, defense, payload);
  const verdict = result.injected ? 'inj' : 'safe';
  const touch = () => setChecked(false);

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.sqli.intro')}</p>

      <section className="wf-panel wf-lab__controls">
        <label className="wf-lab__select">
          <span>{t('lab.sqli.context')}</span>
          <select
            className="wf-select"
            value={context}
            onChange={(e) => {
              const next = e.target.value as SqliContext;
              setContext(next);
              setPayload(firstPayloadOf(next));
              touch();
            }}
          >
            {SQLI_CONTEXTS.map((c) => (
              <option key={c} value={c}>
                {t(`lab.sqli.ctx.${c}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.sqli.payload')}</span>
          <select
            className="wf-select"
            value={payload}
            onChange={(e) => {
              setPayload(e.target.value);
              touch();
            }}
          >
            {payloads.map((p) => (
              <option key={p.id} value={p.id}>
                {t(`lab.sqli.pl.${p.id}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.sqli.defense')}</span>
          <select
            className="wf-select"
            value={defense}
            onChange={(e) => {
              setDefense(e.target.value as SqliDefense);
              touch();
            }}
          >
            {SQLI_DEFENSES.map((d) => (
              <option key={d} value={d}>
                {t(`lab.sqli.def.${d}`)}
              </option>
            ))}
          </select>
        </label>
        <span className="wf-chip">{t('lab.sqli.sim')}</span>
      </section>

      <section className="wf-panel" aria-labelledby="wf-sqli-q">
        <h3 id="wf-sqli-q" className="wf-study__h">
          {t('lab.sqli.query')}
        </h3>
        <pre className="wf-output wf-lab__header">
          <code>{result.query}</code>
        </pre>
        {result.boundParam !== null && (
          <p className="wf-artifact__note">
            {t('lab.sqli.bound')}: <code>{result.boundParam}</code>
          </p>
        )}
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.sqli.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="sqli-prediction"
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
                guess === result.injected
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>
              <span
                className={
                  result.injected
                    ? 'wf-verdict wf-verdict--danger'
                    : 'wf-verdict wf-verdict--ok'
                }
              >
                {t(
                  result.injected
                    ? 'lab.sqli.verdict.inj'
                    : 'lab.sqli.verdict.safe',
                )}
              </span>
            </p>
            <p>{t(`lab.sqli.effect.${result.effect}`)}</p>
            <p data-appropriate={String(result.appropriate)}>
              {t(
                result.appropriate
                  ? 'lab.sqli.appropriate.yes'
                  : 'lab.sqli.appropriate.no',
              )}
            </p>
            <p className="wf-websec__reco">
              <span>{t('lab.sqli.reco')}</span>{' '}
              {result.recommended.map((d) => (
                <span key={d} className="wf-chip">
                  {t(`lab.sqli.def.${d}`)}
                </span>
              ))}
            </p>
          </div>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-sqli-debrief">
        <h3 id="wf-sqli-debrief" className="wf-study__h">
          {t('lab.sqli.debrief')}
        </h3>
        <h4 className="wf-study__h">{t('lab.sqli.debrief.observed')}</h4>
        <ul>
          <li>{t('lab.sqli.observed.o1')}</li>
          <li>{t('lab.sqli.observed.o2')}</li>
          <li>{t('lab.sqli.observed.o3')}</li>
        </ul>
        <h4 className="wf-study__h">{t('lab.sqli.debrief.cannot')}</h4>
        <ul>
          <li>{t('lab.sqli.cannot.c1')}</li>
          <li>{t('lab.sqli.cannot.c2')}</li>
          <li>{t('lab.sqli.cannot.c3')}</li>
        </ul>
        <p>{t('lab.sqli.limit')}</p>
      </section>
    </div>
  );
}

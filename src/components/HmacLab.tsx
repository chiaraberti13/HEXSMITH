import { useRef, useState } from 'react';
import { compareMac, HMAC_FIXTURES } from '../lib/hmac-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';

export function HmacLab({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (route: Route) => void;
}) {
  const t = (key: string) => translate(lang, key);
  const [variant, setVariant] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [result, setResult] = useState<Awaited<
    ReturnType<typeof compareMac>
  > | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const generation = useRef(0);
  function clear() {
    generation.current++;
    setGuess(null);
    setResult(null);
    setBusy(false);
    setError(false);
  }
  async function check() {
    const current = ++generation.current;
    setBusy(true);
    setError(false);
    setResult(null);
    try {
      const value = await compareMac(variant);
      if (current === generation.current) setResult(value);
    } catch {
      if (current === generation.current) setError(true);
    } finally {
      if (current === generation.current) setBusy(false);
    }
  }
  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.hmac.intro')}</p>
      <section className="wf-panel">
        <label className="wf-lab__select">
          <span>{t('lab.hmac.variant')}</span>
          <select
            className="wf-select"
            value={variant}
            onChange={(event) => {
              setVariant(Number(event.target.value));
              clear();
            }}
          >
            {HMAC_FIXTURES.map((_, i) => (
              <option key={i} value={i}>
                {t('lab.hmac.variant' + i)}
              </option>
            ))}
          </select>
        </label>
        <pre className="wf-output wf-lab__header">
          <code>{JSON.stringify(HMAC_FIXTURES[variant])}</code>
        </pre>
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.hmac.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="hmac-prediction"
                checked={guess === value}
                onChange={() => {
                  clear();
                  setGuess(value);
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
            disabled={guess === null || busy}
            onClick={() => void check()}
          >
            {t('lab.cookie.check')}
          </button>
          <button
            type="button"
            className="ds-btn"
            onClick={() => {
              setVariant(0);
              clear();
            }}
          >
            {t('lab.cookie.reset')}
          </button>
        </div>
        {busy && <p role="status">{t('lab.hmac.busy')}</p>}
        {error && <p role="alert">{t('lab.hmac.error')}</p>}
        {result && (
          <div role="status">
            <strong>
              {t(
                guess === result.matches
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>{t('lab.hmac.reference')}</p>
            <pre className="wf-output wf-lab__header">
              <code>{result.reference}</code>
            </pre>
            <p>{t('lab.hmac.observed')}</p>
            <pre className="wf-output wf-lab__header">
              <code>{result.observed}</code>
            </pre>
            <p>{t(result.matches ? 'lab.hmac.equal' : 'lab.hmac.different')}</p>
            <p>{t('lab.hmac.limit')}</p>
          </div>
        )}
      </section>
      <section className="wf-panel wf-lab__links">
        {(['guide', 'simulations', 'assessment'] as const).map((section, i) => (
          <button
            key={section}
            type="button"
            className="ds-btn"
            onClick={() => onNavigate({ section, item: 'hashing' })}
          >
            {t(['lab.openGuide', 'lab.openSim', 'lab.openAssess'][i]!)}
          </button>
        ))}
      </section>
    </div>
  );
}

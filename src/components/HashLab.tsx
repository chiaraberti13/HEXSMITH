import { useRef, useState } from 'react';
import { compareDigest, HASH_VARIANTS } from '../lib/hash-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';

export function HashLab({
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
    ReturnType<typeof compareDigest>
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
      const value = await compareDigest(HASH_VARIANTS[variant]!);
      if (current === generation.current) setResult(value);
    } catch {
      if (current === generation.current) setError(true);
    } finally {
      if (current === generation.current) setBusy(false);
    }
  }
  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.hashing.intro')}</p>
      <section className="wf-panel">
        <label className="wf-lab__select">
          <span>{t('lab.hashing.variant')}</span>
          <select
            className="wf-select"
            value={variant}
            onChange={(event) => {
              setVariant(Number(event.target.value));
              clear();
            }}
          >
            {HASH_VARIANTS.map((_, i) => (
              <option key={i} value={i}>
                {t('lab.hashing.variant' + i)}
              </option>
            ))}
          </select>
        </label>
        <pre className="wf-output wf-lab__header">
          <code>{JSON.stringify(HASH_VARIANTS[variant])}</code>
        </pre>
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.hashing.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="hash-prediction"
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
        {busy && <p role="status">{t('lab.hashing.busy')}</p>}
        {error && <p role="alert">{t('lab.hashing.error')}</p>}
        {result && (
          <div role="status">
            <strong>
              {t(
                guess === result.matches
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <p>{t('lab.hashing.reference')}</p>
            <pre className="wf-output wf-lab__header">
              <code>{result.reference}</code>
            </pre>
            <p>{t('lab.hashing.observed')}</p>
            <pre className="wf-output wf-lab__header">
              <code>{result.observed}</code>
            </pre>
            <p>
              {t(
                result.matches ? 'lab.hashing.equal' : 'lab.hashing.different',
              )}
            </p>
            <p>{t('lab.hashing.limit')}</p>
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

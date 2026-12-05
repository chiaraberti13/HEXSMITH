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
        <pre className="wf-output wf-lab__header">
          <code>{outcome.input}</code>
        </pre>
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

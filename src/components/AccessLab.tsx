import { useState } from 'react';
import {
  ACCESS_INVOICES,
  ACCESS_POLICIES,
  ACCESS_USERS,
  evaluateAccess,
  isBrokenAccess,
  type AccessPolicy,
} from '../lib/access-lab.ts';
import { translate, type Lang } from '../i18n/index.ts';

const INITIAL = {
  policy: 'authn-only' as AccessPolicy,
  user: 'u-bob',
  invoice: 1001,
};

export function AccessLab({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [policy, setPolicy] = useState<AccessPolicy>(INITIAL.policy);
  const [user, setUser] = useState(INITIAL.user);
  const [invoice, setInvoice] = useState(INITIAL.invoice);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const decision = evaluateAccess(policy, {
    userId: user === 'none' ? null : user,
    invoiceId: invoice,
  });
  const broken = isBrokenAccess(decision);
  function touch() {
    setChecked(false);
  }

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.access.intro')}</p>
      <section className="wf-panel">
        <label className="wf-lab__select">
          <span>{t('lab.access.policy')}</span>
          <select
            className="wf-select"
            value={policy}
            onChange={(e) => {
              setPolicy(e.target.value as AccessPolicy);
              touch();
            }}
          >
            {ACCESS_POLICIES.map((p) => (
              <option key={p} value={p}>
                {t(`lab.access.policy.${p}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.access.caller')}</span>
          <select
            className="wf-select"
            value={user}
            onChange={(e) => {
              setUser(e.target.value);
              touch();
            }}
          >
            <option value="none">{t('lab.access.anonymous')}</option>
            {ACCESS_USERS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>
        </label>
        <label className="wf-lab__select">
          <span>{t('lab.access.object')}</span>
          <select
            className="wf-select"
            value={invoice}
            onChange={(e) => {
              setInvoice(Number(e.target.value));
              touch();
            }}
          >
            {[...ACCESS_INVOICES.map((i) => i.id), 9999].map((id) => (
              <option key={id} value={id}>
                GET /api/invoices/{id}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.access.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="access-prediction"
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
              setPolicy(INITIAL.policy);
              setUser(INITIAL.user);
              setInvoice(INITIAL.invoice);
              setGuess(null);
              setChecked(false);
            }}
          >
            {t('lab.cookie.reset')}
          </button>
        </div>
        {checked && (
          <div role="status">
            <strong>
              {t(
                guess === decision.disclosed
                  ? 'lab.cookie.match'
                  : 'lab.cookie.mismatch',
              )}
            </strong>
            <pre className="wf-output wf-lab__header">
              <code>
                {`HTTP ${decision.status}`}
                {decision.disclosed
                  ? ` · ${JSON.stringify(ACCESS_INVOICES.find((i) => i.id === invoice))}`
                  : ''}
              </code>
            </pre>
            <p>{t(`lab.access.reason.${decision.reason}`)}</p>
            <p>
              <strong>
                {t(broken ? 'lab.access.broken' : 'lab.access.sound')}
              </strong>
            </p>
            <p>{t('lab.access.limit')}</p>
          </div>
        )}
      </section>
    </div>
  );
}

import { useRef, useState } from 'react';
import { OPERATIONS, OPERATION_BY_ID } from '../content/operations.ts';
import { detectFormats, type Detection } from '../content/detect.ts';
import {
  asAnyOperation,
  defaultParams,
  type OperationMeta,
} from '../content/types.ts';
import { formatResult } from '../content/result.ts';
import { translateError } from '../content/format.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { hmacOp } from '../lib/hmac.ts';
import { useOperation } from './useOperation.ts';
import { DefensePanel } from './DefensePanel.tsx';
import { ReportView } from './ReportView.tsx';
import { RequestInterpretation } from './RequestInterpretation.tsx';
import { ByteComparison } from './ByteComparison.tsx';

const FIRST_OP_ID = OPERATIONS[0]?.id ?? '';

// HMAC è un'operazione CON CHIAVE: resta FUORI dal catalogo delle ricette e dalla
// relativa allowlist, così una chiave segreta non può mai entrare in una ricetta
// condivisibile (privacy). Vive solo nel Workbench, il cui stato non lascia il browser.
const HMAC: OperationMeta = {
  id: hmacOp.id,
  i18nBase: 'hmac',
  category: 'hash',
  op: asAnyOperation(hmacOp),
  booleanParams: [],
  selectParams: [
    {
      name: 'algorithm',
      labelKey: 'op.param.hmacAlgorithm',
      options: ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'],
      default: 'SHA-256',
    },
  ],
  secretParams: [{ name: 'key', labelKey: 'op.param.hmacKey', default: '' }],
  defense: { cwe: 'CWE-327', owasp: 'A04:2025' },
};
const WORKBENCH_OPERATIONS = [...OPERATIONS, HMAC];

interface WorkbenchProps {
  lang: Lang;
}

/**
 * Tavolo a tre blocchi: Input · Operazione+Output · Difesa (sempre visibile).
 * È il template replicabile per tutte le operazioni: aggiungerne una è questione
 * di dati (content/operations.ts + i18n), non di nuova UI.
 */
export function Workbench({ lang }: WorkbenchProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);

  const [input, setInput] = useState('Hexsmith');
  const [opId, setOpId] = useState(FIRST_OP_ID);
  const isHmac = opId === HMAC.id;
  const meta = isHmac ? HMAC : OPERATION_BY_ID.get(opId);
  const [params, setParams] = useState<Record<string, unknown>>(() =>
    meta ? defaultParams(meta) : {},
  );
  const operationSelect = useRef<HTMLSelectElement>(null);
  const [copied, setCopied] = useState(false);

  const { result, error, pending } = useOperation(
    isHmac && !params.key ? undefined : meta,
    input,
    params,
    isHmac,
  );

  // Auto-detect proattivo: mentre si scrive, Hexsmith PROPONE le decodifiche
  // probabili (senza applicarle da solo) e mostra l'operazione già selezionata
  // in fondo. Guida i non esperti senza sorprese. Vedi `detectFormats`.
  const suggestions: Detection[] =
    input.trim() === ''
      ? []
      : detectFormats(input).filter((d) => d.opId !== opId);

  function selectOperation(id: string) {
    setOpId(id);
    const next = id === HMAC.id ? HMAC : OPERATION_BY_ID.get(id);
    setParams(next ? defaultParams(next) : {});
    setCopied(false);
  }

  function changeInput(value: string) {
    setInput(value);
  }

  function applyHint(id: string) {
    selectOperation(id);
    // Riporta il focus al selettore: il cambio di operazione è percepibile da
    // tastiera e screen reader (accessibilità).
    operationSelect.current?.focus();
  }

  function toggleParam(name: string, value: boolean) {
    setParams((prev) => ({ ...prev, [name]: value }));
  }

  function setParam(name: string, value: string) {
    setParams((prev) => ({ ...prev, [name]: value }));
  }

  const report = result?.kind === 'report' ? result.report : null;
  const display = result ? formatResult(result) : null;
  const outputState = pending
    ? 'pending'
    : error
      ? 'error'
      : display
        ? 'ready'
        : 'idle';

  async function copyOutput() {
    if (!display) return;
    try {
      await navigator.clipboard.writeText(display.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard non disponibile: nessuna azione */
    }
  }

  return (
    <div className="wf-workbench">
      <div className="wf-workbench__io">
        {/* Input */}
        <section className="wf-panel">
          <label className="wf-panel__label" htmlFor="wf-input">
            {t('app.inputLabel')}
          </label>
          <textarea
            id="wf-input"
            className="wf-textarea"
            value={input}
            spellCheck={false}
            autoComplete="off"
            placeholder={t('app.inputPlaceholder')}
            onChange={(event) => changeInput(event.target.value)}
            rows={6}
          />
          <p className="wf-panel__meta">
            {t('app.chars', { n: input.length })}
          </p>

          {suggestions.length > 0 && (
            <div
              className="wf-detect"
              role="group"
              aria-label={t('detect.title')}
            >
              <p className="wf-detect__hint">{t('detect.suggest')}</p>
              <ul className="wf-detect__list">
                {suggestions.map((s) => (
                  <li key={s.opId} className="wf-detect__item">
                    <button
                      type="button"
                      className="ds-btn ds-btn--sm"
                      title={t(s.reasonKey)}
                      onClick={() => applyHint(s.opId)}
                    >
                      {t(
                        `op.${OPERATION_BY_ID.get(s.opId)?.i18nBase ?? s.opId}.label`,
                      )}
                    </button>
                    <span className="wf-detect__reason">{t(s.reasonKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Operazione + Output */}
        <section className="wf-panel">
          <label className="wf-panel__label" htmlFor="wf-op">
            {t('app.operationLabel')}
          </label>
          <select
            id="wf-op"
            ref={operationSelect}
            className="wf-select"
            value={opId}
            onChange={(event) => selectOperation(event.target.value)}
          >
            {WORKBENCH_OPERATIONS.map((operation) => (
              <option key={operation.id} value={operation.id}>
                {translate(lang, `op.${operation.i18nBase}.label`)}
              </option>
            ))}
          </select>

          {meta && (
            <p className="wf-op__description">
              {translate(lang, `op.${meta.i18nBase}.description`)}
            </p>
          )}

          {meta?.booleanParams.map((param) => (
            <label key={param.name} className="wf-checkbox">
              <input
                type="checkbox"
                checked={Boolean(params[param.name])}
                onChange={(event) =>
                  toggleParam(param.name, event.target.checked)
                }
              />
              {t(param.labelKey)}
            </label>
          ))}

          {meta?.selectParams?.map((param) => (
            <label key={param.name} className="wf-field">
              <span className="wf-field__label">{t(param.labelKey)}</span>
              <select
                className="wf-select wf-select--compact"
                value={String(params[param.name] ?? param.default)}
                onChange={(event) => setParam(param.name, event.target.value)}
              >
                {param.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ))}

          {meta?.secretParams?.map((param) => (
            <label key={param.name} className="wf-field">
              <span className="wf-field__label">{t(param.labelKey)}</span>
              <input
                type="password"
                className="wf-input-text"
                autoComplete="off"
                spellCheck={false}
                value={String(params[param.name] ?? '')}
                onChange={(event) => setParam(param.name, event.target.value)}
              />
            </label>
          ))}

          <div className="wf-output-head">
            <span className="wf-panel__label">{t('app.outputLabel')}</span>
            <button
              type="button"
              className="ds-btn"
              onClick={copyOutput}
              disabled={!display || (isHmac && !params.key)}
            >
              {copied ? t('app.copied') : t('app.copy')}
            </button>
          </div>

          <output
            className="wf-output wf-compute-result"
            data-state={outputState}
            aria-live="polite"
            aria-busy={pending}
          >
            <span className="wf-compute-label">
              {t(`app.compute.${outputState}`)}
            </span>
            {error ? (
              <span className="wf-output__error" role="alert">
                {translateError(lang, error)}
              </span>
            ) : isHmac && !params.key ? (
              <span className="wf-output__hint">{t('hmac.enterKey')}</span>
            ) : input === '' && !isHmac ? (
              <span className="wf-output__hint">{t('app.emptyInput')}</span>
            ) : report ? (
              <ReportView report={report} lang={lang} />
            ) : display ? (
              <>
                <pre tabIndex={0} className="wf-output__value">
                  {display.text}
                </pre>
                <p className="wf-panel__meta">
                  {t('app.bytes', { n: display.byteLength })}
                  {display.binary ? ` · ${t('app.binaryNote')}` : ''}
                </p>
              </>
            ) : null}
          </output>
        </section>
      </div>

      {!pending && !error && result && result.kind !== 'report' && (
        <ByteComparison input={input} output={result} lang={lang} />
      )}

      {opId === 'http-inspect' && (
        <details className="wf-panel wf-http-flow">
          <summary>{t('http.flow.title')}</summary>
          <ol className="wf-http-flow__steps" role="list">
            <li>{t('http.flow.client')}</li>
            <li>{t('http.flow.proxy')}</li>
            <li>{t('http.flow.app')}</li>
          </ol>
          <p>{t('http.flow.check')}</p>
        </details>
      )}

      {/* Difesa: sempre accanto al passaggio selezionato */}
      {meta && <DefensePanel subject={meta} lang={lang} />}

      {/* Diagramma contestuale: interpretazione della richiesta, per lo strumento HTTP */}
      {meta?.id === 'http-inspect' && <RequestInterpretation lang={lang} />}
    </div>
  );
}

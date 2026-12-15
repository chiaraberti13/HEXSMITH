import { useState } from 'react';
import {
  CAPTURE,
  analyzeFlow,
  dissectFrame,
  flows,
  type CaptureFrame,
} from '../lib/traffic.ts';
import { translate, type Lang } from '../i18n/index.ts';

/**
 * Traffic Inspector (closed model). A Wireshark-like view over a fixed synthetic
 * capture: a timeline of frames, and for the selected frame the fields derived
 * by the real dissectors (DNS, TLS SNI, HTTP head). The analysis panel shows how
 * the destination host leaks on an HTTPS flow (DNS + SNI) while its payload stays
 * opaque, versus a plain-HTTP flow where everything is on the wire. Nothing is
 * captured and nothing is sent.
 */
export function TrafficInspector({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [selected, setSelected] = useState<CaptureFrame>(CAPTURE[0]!);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const rows = dissectFrame(selected);
  const flowAnalyses = flows().map((f) => analyzeFlow(f));
  // Teaching check: can the HTTPS request path be read from this capture?
  const httpsFlow = analyzeFlow('A');
  const truth = httpsFlow.payloadObservable; // false: TLS protects the payload
  const verdict = truth ? 'observable' : 'opaque';

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.traffic.intro')}</p>

      <section className="wf-panel" aria-labelledby="wf-traffic-tl">
        <div className="wf-lab__controls">
          <h3 id="wf-traffic-tl" className="wf-study__h">
            {t('lab.traffic.timeline')}
          </h3>
          <span className="wf-chip">{t('lab.traffic.sim')}</span>
        </div>
        <ol className="wf-traffic__timeline">
          {CAPTURE.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                className="wf-traffic__frame"
                aria-pressed={selected.id === f.id}
                data-flow={f.flow}
                data-selected={String(selected.id === f.id)}
                onClick={() => setSelected(f)}
              >
                <span className="wf-traffic__time">{f.time} ms</span>
                <span className="wf-traffic__kind">
                  {t(`lab.traffic.kind.${f.kind}`)}
                </span>
                <span className="wf-traffic__flow">
                  {t('lab.traffic.flow')} {f.flow}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="wf-panel" aria-labelledby="wf-traffic-detail">
        <h3 id="wf-traffic-detail" className="wf-study__h">
          {t('lab.traffic.detail')}
        </h3>
        <p className="wf-traffic__transport">
          <code>{selected.transport}</code>
        </p>
        {rows.length === 0 ? (
          <p
            role="note"
            data-opaque="true"
            className="wf-verdict wf-verdict--ok"
          >
            {t('lab.traffic.opaque')}
            {selected.opaqueBytes ? ` (${selected.opaqueBytes} B)` : ''}
          </p>
        ) : (
          <dl className="wf-artifact__facts">
            {rows.map((r) => (
              <div key={r.key}>
                <dt>{t(`lab.traffic.field.${r.key}`)}</dt>
                <dd>
                  <code>{r.value}</code>{' '}
                  <span className="wf-chip" data-computed={String(r.computed)}>
                    {t(
                      r.computed ? 'lab.traffic.computed' : 'lab.traffic.given',
                    )}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-traffic-analysis">
        <h3 id="wf-traffic-analysis" className="wf-study__h">
          {t('lab.traffic.analysis')}
        </h3>
        {flowAnalyses.map((a) => (
          <dl key={a.flow} className="wf-artifact__facts" data-flow={a.flow}>
            <div>
              <dt>{t('lab.traffic.flow')}</dt>
              <dd>
                {a.flow} — {t(`lab.traffic.scheme.${a.scheme}`)}
              </dd>
            </div>
            <div>
              <dt>{t('lab.traffic.host')}</dt>
              <dd>
                <code>{a.host}</code>
              </dd>
            </div>
            <div>
              <dt>{t('lab.traffic.sources')}</dt>
              <dd>
                {a.hostSources.map((s) => (
                  <span key={s} className="wf-chip">
                    {t(`lab.traffic.src.${s}`)}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>{t('lab.traffic.payload')}</dt>
              <dd data-observable={String(a.payloadObservable)}>
                {t(
                  a.payloadObservable
                    ? 'lab.traffic.payload.yes'
                    : 'lab.traffic.payload.no',
                )}
              </dd>
            </div>
          </dl>
        ))}
      </section>

      <section className="wf-panel">
        <fieldset className="wf-lab__controls">
          <legend>{t('lab.traffic.predict')}</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className="wf-lab__check">
              <input
                type="radio"
                name="traffic-prediction"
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
              setSelected(CAPTURE[0]!);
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
              {t(guess === truth ? 'lab.cookie.match' : 'lab.cookie.mismatch')}
            </strong>
            <p>
              <span className="wf-verdict wf-verdict--ok">
                {t(`lab.traffic.verdict.${verdict}`)}
              </span>
            </p>
          </div>
        )}
      </section>

      <section className="wf-panel" aria-labelledby="wf-traffic-debrief">
        <h3 id="wf-traffic-debrief" className="wf-study__h">
          {t('lab.traffic.debrief')}
        </h3>
        <h4 className="wf-study__h">{t('lab.traffic.debrief.observed')}</h4>
        <ul>
          <li>{t('lab.traffic.observed.o1')}</li>
          <li>{t('lab.traffic.observed.o2')}</li>
          <li>{t('lab.traffic.observed.o3')}</li>
        </ul>
        <h4 className="wf-study__h">{t('lab.traffic.debrief.cannot')}</h4>
        <ul>
          <li>{t('lab.traffic.cannot.c1')}</li>
          <li>{t('lab.traffic.cannot.c2')}</li>
          <li>{t('lab.traffic.cannot.c3')}</li>
        </ul>
        <p>{t('lab.traffic.limit')}</p>
      </section>
    </div>
  );
}

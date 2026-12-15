import { useEffect, useState } from 'react';
import { FILES, FILE_NAMES } from '../lib/vterm.ts';
import {
  analyzeArtifact,
  redactIoc,
  redactedIocReport,
  type ArtifactReport,
  type RedactionMode,
} from '../lib/artifact.ts';
import { translate, type Lang } from '../i18n/index.ts';

/**
 * Artifact Explorer (EV-04-ART / HS-G02): a GUI over the REAL analysis engine
 * (`src/lib/artifact.ts`), which reuses the same primitives as the virtual terminal
 * (`file`, `xxd`, `strings`, `sha256sum`/`md5sum`). The user picks a synthetic
 * artifact; every value shown — magic bytes, detected type, extension-vs-signature
 * verdict, hashes, strings, indicators — is computed from the bytes, never pre-written.
 * No file is opened, executed or fetched. Teaches: the extension is a label, not
 * evidence of content; an extracted indicator is an observation to verify, not proof.
 */
export function ArtifactExplorer({ lang }: { lang: Lang }) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);
  const [name, setName] = useState<string>(FILE_NAMES[0] ?? '');
  const [report, setReport] = useState<ArtifactReport | null>(null);
  const [redaction, setRedaction] = useState<RedactionMode>('none');

  useEffect(() => {
    let active = true;
    const bytes = FILES[name];
    if (!bytes) {
      setReport(null);
      return;
    }
    void analyzeArtifact(name, bytes).then((r) => {
      if (active) setReport(r);
    });
    return () => {
      active = false;
    };
  }, [name]);

  const verdict =
    report == null
      ? null
      : report.extensionMatches === null
        ? 'unknown'
        : report.extensionMatches
          ? 'match'
          : 'mismatch';

  return (
    <div className="wf-lab">
      <p className="wf-xss__intro">{t('lab.artifact.intro')}</p>

      <section className="wf-panel wf-lab__controls">
        <label className="wf-panel__label" htmlFor="wf-artifact-pick">
          {t('lab.artifact.pick')}
        </label>
        <select
          id="wf-artifact-pick"
          className="wf-select"
          value={name}
          onChange={(event) => setName(event.target.value)}
        >
          {FILE_NAMES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <span className="wf-chip">{t('lab.artifact.sim')}</span>
      </section>

      {report && (
        <>
          <section className="wf-panel" aria-labelledby="wf-artifact-ov">
            <h3 id="wf-artifact-ov" className="wf-study__h">
              {t('lab.artifact.overview')}
            </h3>
            <dl className="wf-artifact__facts">
              <div>
                <dt>{t('lab.artifact.size')}</dt>
                <dd>{t('lab.artifact.bytes', { n: report.size })}</dd>
              </div>
              <div>
                <dt>{t('lab.artifact.type')}</dt>
                <dd>{report.detectedType}</dd>
              </div>
              <div>
                <dt>{t('lab.artifact.magic')}</dt>
                <dd>
                  <code>{report.magicHex}</code>
                </dd>
              </div>
            </dl>
          </section>

          <section className="wf-panel" aria-labelledby="wf-artifact-ext">
            <h3 id="wf-artifact-ext" className="wf-study__h">
              {t('lab.artifact.ext')}
            </h3>
            <dl className="wf-artifact__facts">
              <div>
                <dt>{t('lab.artifact.ext.claimed')}</dt>
                <dd>
                  <code>{report.claimedExtension ?? '—'}</code>
                </dd>
              </div>
              <div>
                <dt>{t('lab.artifact.ext.signature')}</dt>
                <dd>
                  <code>{report.signatureExtension ?? '—'}</code>
                </dd>
              </div>
              <div>
                <dt>{t('lab.artifact.mime.extension')}</dt>
                <dd>
                  <code>{report.extensionMime ?? '—'}</code>
                </dd>
              </div>
              <div>
                <dt>{t('lab.artifact.mime.signature')}</dt>
                <dd>
                  <code>{report.signatureMime ?? '—'}</code>
                </dd>
              </div>
            </dl>
            <p
              className="wf-artifact__verdictrow"
              data-verdict={verdict}
              role="status"
            >
              <span
                className={`wf-verdict wf-verdict--${
                  verdict === 'mismatch'
                    ? 'danger'
                    : verdict === 'match'
                      ? 'ok'
                      : 'warn'
                }`}
              >
                {t(`lab.artifact.ext.${verdict}`)}
              </span>
            </p>
            <p className="wf-sim__note">{t('lab.artifact.ext.note')}</p>
            <p className="wf-sim__note">{t('lab.artifact.mime.note')}</p>
          </section>

          <section className="wf-panel" aria-labelledby="wf-artifact-hash">
            <h3 id="wf-artifact-hash" className="wf-study__h">
              {t('lab.artifact.hashes')}
            </h3>
            <dl className="wf-artifact__facts">
              {(['sha256', 'sha1', 'md5'] as const).map((algo) => (
                <div key={algo}>
                  <dt>{algo.toUpperCase()}</dt>
                  <dd>
                    <code className="wf-artifact__hash">
                      {report.hashes[algo]}
                    </code>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="wf-panel" aria-labelledby="wf-artifact-str">
            <h3 id="wf-artifact-str" className="wf-study__h">
              {t('lab.artifact.strings')}
            </h3>
            {report.strings.length > 0 ? (
              <pre
                className="wf-output wf-artifact__strings"
                tabIndex={0}
                role="region"
                aria-label={t('lab.artifact.strings')}
              >
                {report.strings.join('\n')}
              </pre>
            ) : (
              <p className="wf-sim__note">{t('lab.artifact.strings.empty')}</p>
            )}
          </section>

          <section className="wf-panel" aria-labelledby="wf-artifact-ioc">
            <h3 id="wf-artifact-ioc" className="wf-study__h">
              {t('lab.artifact.iocs')}
            </h3>
            {report.iocs.length > 0 ? (
              <>
                <label className="wf-lab__select">
                  <span>{t('lab.artifact.redact')}</span>
                  <select
                    className="wf-select"
                    value={redaction}
                    onChange={(e) =>
                      setRedaction(e.target.value as RedactionMode)
                    }
                  >
                    {(['none', 'defang', 'mask'] as const).map((m) => (
                      <option key={m} value={m}>
                        {t(`lab.artifact.redact.${m}`)}
                      </option>
                    ))}
                  </select>
                </label>
                <ul className="wf-artifact__iocs">
                  {report.iocs.map((ioc) => (
                    <li key={`${ioc.kind}:${ioc.value}`}>
                      <span className="wf-chip">
                        {t(`lab.artifact.ioc.${ioc.kind}`)}
                      </span>{' '}
                      <code>{redactIoc(ioc, redaction)}</code>
                    </li>
                  ))}
                </ul>
                {redaction !== 'none' && (
                  <>
                    <h4 className="wf-study__h">
                      {t('lab.artifact.redact.report')}
                    </h4>
                    <pre className="wf-output wf-lab__header">
                      <code>{redactedIocReport(report.iocs, redaction)}</code>
                    </pre>
                  </>
                )}
              </>
            ) : (
              <p className="wf-sim__note">{t('lab.artifact.iocs.empty')}</p>
            )}
            <p className="wf-sim__note">{t('lab.artifact.iocs.note')}</p>
            <p className="wf-sim__note">{t('lab.artifact.redact.note')}</p>
          </section>

          <section className="wf-panel" role="note">
            <h3 className="wf-study__h">{t('lab.artifact.debrief')}</h3>
            <p>
              <strong>{t('lab.artifact.debrief.observed')}</strong>
            </p>
            <ul>
              {['o1', 'o2', 'o3'].map((k) => (
                <li key={k}>{t(`lab.artifact.observed.${k}`)}</li>
              ))}
            </ul>
            <p>
              <strong>{t('lab.artifact.debrief.cannot')}</strong>
            </p>
            <ul>
              {['c1', 'c2', 'c3'].map((k) => (
                <li key={k}>{t(`lab.artifact.cannot.${k}`)}</li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

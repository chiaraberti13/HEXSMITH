import { useMemo } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { WfValue } from '../core/index.ts';
import { translate, type Lang } from '../i18n/index.ts';

import { compareBytePreview } from '../lib/byte-comparison.ts';

/** A positional comparison of actual input/output bytes, not a semantic edit diff. */
export function ByteComparison({
  input,
  output,
  lang,
}: {
  input: string;
  output: WfValue;
  lang: Lang;
}) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);
  const comparison = useMemo(
    () => compareBytePreview(input, output),
    [input, output],
  );
  const hex = (byte: number | undefined) =>
    byte === undefined ? '—' : byte.toString(16).padStart(2, '0');
  return (
    <details className="wf-panel wf-byte-compare">
      <summary>
        <span>{t('byte.compare.title')}</span>
        <span className="wf-byte-compare__counts">
          {t('byte.compare.count', {
            before: comparison.beforeLength,
            after: comparison.afterLength,
          })}
        </span>
      </summary>
      <p className="wf-op__description">{t('byte.compare.hint')}</p>
      <div className="wf-byte-compare__legend">
        <span>{t('byte.compare.changed')}</span>
        <span>{t('byte.compare.missing')}</span>
      </div>
      <ol
        className="wf-byte-compare__grid"
        aria-label={t('byte.compare.title')}
      >
        {comparison.rows.map(({ index, from, to, changed }) => (
          <li
            key={index}
            data-changed={changed}
            aria-label={t('byte.compare.position', {
              n: index,
              before: hex(from),
              after: hex(to),
            })}
          >
            <span className="wf-byte-compare__position" aria-hidden="true">
              {String(index).padStart(2, '0')}
            </span>
            <code aria-hidden="true">{hex(from)}</code>
            <ArrowDown
              className="wf-byte-compare__arrow"
              aria-hidden="true"
              size={14}
            />
            <code aria-hidden="true">{hex(to)}</code>
            <span className="wf-byte-compare__mark" aria-hidden="true">
              {changed ? '≠' : '='}
            </span>
          </li>
        ))}
      </ol>
      <div className="wf-byte-compare__types" aria-hidden="true">
        <span>UTF-8</span>
        <ArrowRight size={14} />
        <span>{output.kind === 'bytes' ? t('byte.compare.raw') : 'UTF-8'}</span>
      </div>
    </details>
  );
}

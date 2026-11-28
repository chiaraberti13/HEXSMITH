import type { Report } from '../core/index.ts';
import { translate, type Lang } from '../i18n/index.ts';

/**
 * Rende un report (famiglia analyze) con evidenziazione per severità.
 *
 * I campi possono portare testo letterale (token tecnici, valori dinamici) oppure
 * una chiave i18n (`labelKey`/`valueKey`/`titleKey`): in quest'ultimo caso la frase
 * viene risolta QUI nella lingua corrente, così il report non mescola IT ed EN.
 */
export function ReportView({ report, lang }: { report: Report; lang: Lang }) {
  const title = report.titleKey
    ? translate(lang, report.titleKey)
    : report.title;

  return (
    <div className="wf-report" aria-label={title}>
      <dl className="wf-report__list">
        {report.fields.map((field, index) => {
          const label = field.labelKey
            ? translate(lang, field.labelKey, field.labelParams)
            : field.label;
          const value = field.valueKey
            ? translate(lang, field.valueKey, field.valueParams)
            : field.value;
          return (
            <div
              key={index}
              className={`wf-report__row wf-report__row--${field.severity ?? 'info'}`}
            >
              <dt className="wf-report__key">{label}</dt>
              <dd className="wf-report__value">{value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

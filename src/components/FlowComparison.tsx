import type { FlowDiff, FlowOutcome } from '../lib/http-flow.ts';
import { translate, type Lang } from '../i18n/index.ts';

export function FlowComparison({
  baseline,
  outcome,
  diff,
  lang,
}: {
  baseline: FlowOutcome;
  outcome: FlowOutcome;
  diff: FlowDiff;
  lang: Lang;
}) {
  const t = (key: string) => translate(lang, key);
  const rows = [
    ...diff.headersAdded.map((header) => ({
      id: `added-${header.name}`,
      title: header.name,
      type: 'added',
      before: undefined,
      after: header.value,
    })),
    ...diff.headersRemoved.map((header) => ({
      id: `removed-${header.name}`,
      title: header.name,
      type: 'removed',
      before: header.value,
      after: undefined,
    })),
    ...diff.headersChanged.map((header) => ({
      id: `changed-${header.name}`,
      title: header.name,
      type: 'changed',
      before: header.before,
      after: header.after,
    })),
    ...diff.observationsChanged.map((observation) => ({
      id: `observation-${observation.id}`,
      title: t('lab.flow.cmp.observation'),
      type: 'observation',
      before: observation.before
        ? t(`lab.flow.obs.${observation.before}`)
        : undefined,
      after: observation.after
        ? t(`lab.flow.obs.${observation.after}`)
        : undefined,
    })),
  ];
  const value = (text: string | undefined, mono = false) => (
    <dd className={mono ? 'wf-devtools__mono' : undefined}>
      {text ?? t('lab.flow.cmp.absent')}
    </dd>
  );
  const serverLabel = (result: FlowOutcome) =>
    t(`lab.flow.node.${result.serverProcessed ? 'served' : 'skipped'}`);
  return (
    <div className="wf-flow-compare">
      <p>{t('lab.flow.cmp.intro')}</p>
      <p role="status" className="wf-flow-compare__summary">
        {rows.length === 0 && !diff.status
          ? t('lab.flow.cmp.same')
          : translate(lang, 'lab.flow.cmp.count', {
              n: rows.length + (diff.status ? 1 : 0),
            })}
      </p>
      <div className="wf-flow-compare__outcomes">
        {[baseline, outcome].map((result, index) => (
          <section
            key={index}
            aria-label={t(`lab.flow.cmp.${index ? 'after' : 'before'}`)}
          >
            <h4>{t(`lab.flow.cmp.${index ? 'after' : 'before'}`)}</h4>
            <strong>HTTP {result.response.status}</strong>
            <p>
              {t('lab.flow.node.server')}: {serverLabel(result)}
            </p>
          </section>
        ))}
      </div>
      {rows.length > 0 && (
        <ul className="wf-flow-compare__rows">
          {rows.map((row) => (
            <li key={row.id} data-change={row.type}>
              <h4>
                {row.type !== 'observation' && (
                  <span>{t(`lab.flow.cmp.${row.type}`)} · </span>
                )}
                {row.title}
              </h4>
              <dl className="wf-flow-compare__values">
                <div>
                  <dt>{t('lab.flow.cmp.before')}</dt>
                  {value(row.before, row.type !== 'observation')}
                </div>
                <div>
                  <dt>{t('lab.flow.cmp.after')}</dt>
                  {value(row.after, row.type !== 'observation')}
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

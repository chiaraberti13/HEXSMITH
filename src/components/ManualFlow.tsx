import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { translate, type Lang } from '../i18n/index.ts';

const concepts = {
  http: ['request', 'policy', 'response'],
  encoding: ['text', 'bytes', 'format'],
  jwt: ['decode', 'verify', 'claims'],
  cookie: ['set', 'store', 'send'],
  csp: ['policy', 'resource', 'decision'],
  cors: ['origin', 'headers', 'read'],
  hashing: ['input', 'digest', 'compare'],
} as const;

/** A selected node explains one causal step; all steps are real concepts, not progress points. */
export function ManualFlow({
  moduleId,
  lang,
}: {
  moduleId: string;
  lang: Lang;
}) {
  const [selected, setSelected] = useState(0);
  const t = (key: string) => translate(lang, key);
  const steps = concepts[moduleId as keyof typeof concepts];
  if (!steps) return null;
  const title = t(`manual.flow.${moduleId}.title`);
  return (
    <section className="wf-panel wf-manual-flow" aria-label={title}>
      <h3>{title}</h3>
      <ol className="wf-manual-flow__nodes">
        {steps.map((step, index) => (
          <li key={step}>
            <button
              type="button"
              className="ds-btn"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {t(`manual.flow.${moduleId}.${step}.label`)}
            </button>
            {index < steps.length - 1 && (
              <>
                <ArrowRight
                  aria-hidden="true"
                  className="wf-manual-flow__arrow"
                />
                <ArrowDown
                  aria-hidden="true"
                  className="wf-manual-flow__arrow-mobile"
                />
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="wf-manual-flow__detail" role="status">
        {t(`manual.flow.${moduleId}.${steps[selected]}.detail`)}
      </p>
    </section>
  );
}

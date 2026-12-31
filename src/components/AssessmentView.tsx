import { EcosystemQuestionNav } from './EcosystemQuestionNav';
import { useEffect, useRef, useState } from 'react';
import {
  ASSESSMENT_ITEMS,
  ASSESSMENT_OPTIONS,
  summarize,
  type AssessmentItem,
} from '../content/assessment.ts';
import { STUDY_BY_ID, STUDY_MODULES } from '../content/study.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { useAppStore } from '../store.ts';
import type { Route } from '../navigation.ts';

interface AssessmentViewProps {
  lang: Lang;
  /** Modulo da verificare (deep link `#/assessment/<modulo>`); assente = tutti. */
  moduleId?: string | undefined;
  onNavigate: (route: Route) => void;
}

const OPTION_INDEXES = Array.from({ length: ASSESSMENT_OPTIONS }, (_, i) => i);

/**
 * Verifica: esercizi scenario-based con feedback su ogni opzione (anche sui
 * distrattori), ripasso degli errori e progressi locali non sensibili. Ogni esercizio
 * riconosce come corretta la risposta «dati insufficienti» quando lo è.
 */
export function AssessmentView({
  lang,
  moduleId,
  onNavigate,
}: AssessmentViewProps) {
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(lang, key, params);
  const { assessment, recordAssessment, resetAssessment } = useAppStore();
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const items = moduleId
    ? ASSESSMENT_ITEMS.filter((item) => item.moduleId === moduleId)
    : ASSESSMENT_ITEMS;
  const summary = summarize(items, assessment);
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(false);
  const current = Math.min(index, Math.max(0, items.length - 1));
  const wrong = items.filter((item) => assessment[item.id]?.correct === false);
  const pendingFocus = useRef(false);
  // Move focus to the exercise the learner navigated to, so keyboard and screen-reader
  // users land on the new question. Only on explicit navigation, never on first render
  // or when switching view mode, so it does not fight their place.
  useEffect(() => {
    if (!pendingFocus.current || all) {
      pendingFocus.current = false;
      return;
    }
    pendingFocus.current = false;
    const target = items[current];
    if (target) document.getElementById(`wf-assess-sec-${target.id}`)?.focus();
  }, [current, all, items]);

  function submit(item: AssessmentItem) {
    const choice = picked[item.id];
    if (choice === undefined) return;
    recordAssessment(item.id, choice === item.correct);
    setRevealed({ ...revealed, [item.id]: true });
  }

  function retry(item: AssessmentItem) {
    const { [item.id]: _p, ...restPicked } = picked;
    const { [item.id]: _r, ...restRevealed } = revealed;
    void _p;
    void _r;
    setPicked(restPicked);
    setRevealed(restRevealed);
  }

  return (
    <div className="wf-assess eco-assessment-shell">
      <section className="eco-controls">
        <label className="wf-panel__label" htmlFor="wf-assess-module">
          {t('assess.module')}
        </label>
        <select
          id="wf-assess-module"
          className="wf-select"
          value={moduleId ?? ''}
          onChange={(event) => {
            setIndex(0);
            onNavigate(
              event.target.value
                ? { section: 'assessment', item: event.target.value }
                : { section: 'assessment' },
            );
          }}
        >
          <option value="">{t('assess.all')}</option>
          {STUDY_MODULES.map((module) => (
            <option key={module.id} value={module.id}>
              {translate(lang, `${module.i18nBase}.title`)}
            </option>
          ))}
        </select>
        <p className="wf-detect__hint" role="status">
          {t('assess.progress', {
            done: summary.answered,
            total: summary.total,
            ok: summary.correct,
          })}
        </p>
      </section>

      <EcosystemQuestionNav
        lang={lang}
        count={items.length}
        index={current}
        onChange={(i) => {
          pendingFocus.current = true;
          setIndex(i);
        }}
        all={all}
        onAllChange={setAll}
        answered={summary.answered}
      />
      {items.map((item, n) => {
        const shown = revealed[item.id] === true;
        const choice = picked[item.id];
        const module = STUDY_BY_ID.get(item.moduleId);
        const previous = assessment[item.id];
        return (
          <section
            key={item.id}
            id={`wf-assess-sec-${item.id}`}
            tabIndex={-1}
            className="eco-question-card"
            hidden={!all && n !== current}
            aria-labelledby={`wf-assess-q-${item.id}`}
          >
            <div className="wf-sim__badges">
              <span className="wf-chip">
                {module ? translate(lang, `${module.i18nBase}.title`) : ''}
              </span>
              <span className="wf-chip">{t(`assess.kind.${item.kind}`)}</span>
              <span className="wf-chip">{t(`study.level.${item.level}`)}</span>
              {previous && (
                <span className="wf-chip">
                  {previous.correct ? t('assess.correct') : t('assess.wrong')}
                </span>
              )}
            </div>
            <fieldset className="eco-assessment-options" disabled={shown}>
              <legend id={`wf-assess-q-${item.id}`}>
                {t(`assess.${item.id}.q`)}
              </legend>
              {OPTION_INDEXES.map((index) => {
                const isCorrect = index === item.correct;
                return (
                  <div
                    key={index}
                    className="eco-assessment-option-group"
                    data-chosen={shown && choice === index ? 'true' : 'false'}
                  >
                    <label className="eco-assessment-option">
                      <input
                        type="radio"
                        name={`wf-assess-${item.id}`}
                        checked={choice === index}
                        onChange={() =>
                          setPicked({ ...picked, [item.id]: index })
                        }
                      />
                      <span>{t(`assess.${item.id}.o${index}`)}</span>
                    </label>
                    {shown && (
                      <p
                        className="eco-assessment-feedback"
                        data-correct={isCorrect ? 'true' : 'false'}
                      >
                        <strong>
                          {isCorrect ? t('assess.correct') : t('assess.wrong')}
                          {' · '}
                        </strong>
                        {t(`assess.${item.id}.w${index}`)}
                      </p>
                    )}
                  </div>
                );
              })}
            </fieldset>
            {shown && choice !== undefined && (
              <div
                className="eco-assessment-feedback"
                data-correct={choice === item.correct}
              >
                <span aria-hidden="true">
                  {choice === item.correct ? '✓' : '✗'}
                </span>
                <p role="status">
                  <strong>
                    {choice === item.correct
                      ? t('assess.correct')
                      : t('assess.wrong')}
                  </strong>
                </p>
              </div>
            )}
            {shown && choice !== undefined && choice !== item.correct && (
              <div
                className="wf-assess__explain"
                role="note"
                data-explain="mistake"
              >
                <h4 className="wf-study__h">{t('assess.explain.title')}</h4>
                <p>
                  <strong>{t('assess.explain.you')} · </strong>
                  <span>{t(`assess.${item.id}.o${choice}`)}</span>
                  {' — '}
                  {t(`assess.${item.id}.w${choice}`)}
                </p>
                <p>
                  <strong>{t('assess.explain.correct')} · </strong>
                  <span>{t(`assess.${item.id}.o${item.correct}`)}</span>
                  {' — '}
                  {t(`assess.${item.id}.w${item.correct}`)}
                </p>
                <p className="wf-detect__hint">{t('assess.explain.method')}</p>
              </div>
            )}
            <div className="eco-actions">
              {!shown ? (
                <button
                  type="button"
                  className="ds-btn ds-btn-primary"
                  disabled={choice === undefined}
                  onClick={() => submit(item)}
                >
                  {t('assess.answer')}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="ds-btn"
                    onClick={() => retry(item)}
                  >
                    {t('assess.retry')}
                  </button>
                  <button
                    type="button"
                    className="ds-btn"
                    onClick={() =>
                      onNavigate({ section: 'guide', item: item.moduleId })
                    }
                  >
                    {t('assess.openGuide')}
                  </button>
                </>
              )}
              {!shown && choice === undefined && (
                <span className="wf-detect__hint">{t('assess.pick')}</span>
              )}
            </div>
          </section>
        );
      })}

      <section
        className="eco-assessment-review"
        aria-labelledby="wf-assess-review"
      >
        <h3 id="wf-assess-review" className="wf-study__h">
          {t('assess.review')}
        </h3>
        {wrong.length === 0 ? (
          <p className="wf-op__description">{t('assess.review.empty')}</p>
        ) : (
          <>
            <p className="wf-op__description">{t('assess.review.intro')}</p>
            <ul className="wf-study__list">
              {wrong.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="ds-btn ds-btn--sm"
                    onClick={() =>
                      onNavigate({ section: 'guide', item: item.moduleId })
                    }
                  >
                    {t('assess.openGuide')}
                  </button>{' '}
                  {t(`assess.${item.id}.q`)}
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="eco-actions">
          <button
            type="button"
            className="ds-btn"
            onClick={() => {
              resetAssessment();
              setPicked({});
              setRevealed({});
              setIndex(0);
            }}
          >
            {t('assess.reset')}
          </button>
          <span className="wf-detect__hint">{t('assess.privacy')}</span>
        </div>
      </section>
    </div>
  );
}

import '../ecosystem-layout.css';
import { useEffect, useRef, useState } from 'react';
import {
  STUDY_MODULES,
  STUDY_BY_ID,
  STUDY_LEVELS,
  STUDY_BASE_SECTIONS,
  STUDY_ADV_SECTIONS,
  STUDY_LIST_SECTIONS,
  STUDY_CHECKLIST_SECTIONS,
  type StudyLevel,
} from '../content/study.ts';
import { OPERATION_BY_ID } from '../content/operations.ts';
import { ASSESSMENT_BY_MODULE } from '../content/assessment.ts';
import { moduleSteps } from '../content/module-path.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { ICONS, Icon } from '../ds';
import { ManualFlow } from './ManualFlow.tsx';

interface StudyGuideProps {
  lang: Lang;
  moduleId: string;
  onModuleChange: (id: string) => void;
  /** Vai alla simulazione collegata (teoria → pratica). */
  onOpenSimulation: (simulationId: string) => void;
  /** Vai a un laboratorio collegato (teoria → pratica controllata). */
  onOpenLab: (labId: string) => void;
  /** Vai agli esercizi di verifica del modulo. */
  onOpenAssessment: (moduleId: string) => void;
}

/** Rende una stringa separata da "\n" come elenco puntato. */
function Lines({ text }: { text: string }) {
  return (
    <ul className="wf-study__list">
      {text.split('\n').map((line, index) => (
        <li key={index}>{line}</li>
      ))}
    </ul>
  );
}

/**
 * Guida allo Studio multi-livello (Base/Avanzato) collegata alle simulazioni.
 * Contenuto statico dai cataloghi i18n; glossario a pannello inline che si chiude
 * con Esc o clic fuori. Nessuna rete, nessun dato reale.
 */
export function StudyGuide({
  lang,
  moduleId,
  onModuleChange,
  onOpenSimulation,
  onOpenLab,
  onOpenAssessment,
}: StudyGuideProps) {
  const t = (key: string) => translate(lang, key);
  const [level, setLevel] = useState<StudyLevel>('base');
  const [openTerm, setOpenTerm] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [manualQuery, setManualQuery] = useState('');
  const glossaryRef = useRef<HTMLElement>(null);

  const module = STUDY_BY_ID.get(moduleId) ?? STUDY_MODULES[0];

  // Cambiando modulo, chiudi il glossario e riporta il percorso all'inizio.
  // La posizione è solo stato di sessione: nessun progresso viene registrato.
  useEffect(() => {
    setOpenTerm(null);
    setStepIndex(0);
    setLevel('base');
  }, [moduleId]);

  // Il pannello del glossario si chiude con Esc o con un clic fuori dall'area.
  useEffect(() => {
    if (!openTerm) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenTerm(null);
    };
    const onDown = (event: PointerEvent) => {
      const root = glossaryRef.current;
      if (root && !root.contains(event.target as Node)) setOpenTerm(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [openTerm]);

  if (!module) return null;
  const base = module.i18nBase;

  // Percorso ordinato del modulo (teoria → simulazione → lab → verifica).
  const steps = moduleSteps(module);
  const lastStep = steps.length - 1;

  // Esegue il passo i: sposta il puntatore e compie l'azione corrispondente.
  // Teoria e avanzato restano nella pagina; gli altri passi navigano alla pratica.
  const runStep = (i: number) => {
    const step = steps[i];
    if (!step) return;
    setStepIndex(i);
    switch (step.kind) {
      case 'theory-base':
        setLevel('base');
        break;
      case 'theory-advanced':
        setLevel('advanced');
        break;
      case 'simulation':
        onOpenSimulation(module.simulationId);
        break;
      case 'lab':
        if (step.labId) onOpenLab(step.labId);
        break;
      case 'assessment':
        onOpenAssessment(module.id);
        break;
    }
  };

  const sections =
    level === 'base'
      ? STUDY_BASE_SECTIONS.map((s) => ({ section: s, level: 'base' as const }))
      : STUDY_ADV_SECTIONS.map((s) => ({
          section: s,
          level: 'advanced' as const,
        }));

  return (
    <div className="wf-study">
      <header className="ds-page-head wf-pagehead">
        <p className="ds-eyebrow">{t('overview.eyebrow')}</p>
        <h1 className="ds-h1">{t('study.pageTitle')}</h1>
        <p className="ds-lead">{t('study.intro')}</p>
      </header>

      <div className="eco-stats">
        {(
          [
            [STUDY_MODULES.length, lang === 'it' ? 'Moduli' : 'Modules'],
            [
              STUDY_LEVELS.length,
              lang === 'it' ? 'Livelli per modulo' : 'Levels per module',
            ],
            [
              new Set(STUDY_MODULES.map((m) => m.simulationId)).size,
              lang === 'it' ? 'Simulazioni collegate' : 'Linked simulations',
            ],
          ] as [number, string][]
        ).map(([n, label]) => (
          <div className="eco-stat" key={label}>
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <section className="eco-controls">
        <div className="eco-searchrow">
          <label>
            {lang === 'it' ? 'Cerca nel manuale' : 'Search the manual'}
            <input
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              placeholder={
                lang === 'it'
                  ? 'Titolo o descrizione…'
                  : 'Title or description…'
              }
            />
          </label>
        </div>
      </section>

      <section className="wf-study__index" aria-label={t('study.modules')}>
        <span className="wf-panel__label">{t('study.modules')}</span>
        <p className="wf-detect__hint">{t('study.modules.intro')}</p>
        <ul className="eco-grid wf-study__module-grid">
          {STUDY_MODULES.filter((entry) => {
            const q = manualQuery.trim().toLowerCase();
            if (!q) return true;
            const hay = (
              translate(lang, `${entry.i18nBase}.title`) +
              ' ' +
              translate(lang, `${entry.i18nBase}.summary`)
            ).toLowerCase();
            return hay.includes(q);
          }).map((entry) => {
            const i = STUDY_MODULES.indexOf(entry);
            const active = entry.id === module.id;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  className="eco-card wf-study__module-card"
                  aria-pressed={active}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => onModuleChange(entry.id)}
                >
                  <span className="wf-study__module-n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="wf-study__module-title">
                    {translate(lang, `${entry.i18nBase}.title`)}
                    {active && (
                      <span className="ds-sr-only">
                        {' '}
                        {t('study.module.current')}
                      </span>
                    )}
                  </span>
                  <span className="wf-study__module-sum">
                    {translate(lang, `${entry.i18nBase}.summary`)}
                  </span>
                  <span className="wf-study__module-open" aria-hidden="true">
                    {lang === 'it' ? 'Apri →' : 'Open →'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wf-panel wf-study__controls">
        <h2 className="ds-h2 wf-study__current">{t(`${base}.title`)}</h2>
        <p className="wf-op__description">{t(`${base}.summary`)}</p>

        <div className="wf-study__meta">
          <div
            className="wf-segmented"
            role="group"
            aria-label={t('study.level')}
          >
            {STUDY_LEVELS.map((value) => (
              <button
                key={value}
                type="button"
                className="ds-btn"
                aria-pressed={level === value}
                onClick={() => {
                  setLevel(value);
                  setStepIndex(value === 'base' ? 0 : 1);
                }}
              >
                {t(`study.level.${value}`)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="ds-btn ds-btn-primary wf-study__lead-action"
            onClick={() => onOpenSimulation(module.simulationId)}
          >
            {t('study.openSim')}
          </button>
          {module.labIds.map((labId) => (
            <button
              key={labId}
              type="button"
              className="ds-btn"
              aria-label={`${t('study.openLab')}: ${t(`lab.${labId}.title`)}`}
              onClick={() => onOpenLab(labId)}
            >
              {t('study.openLab')}
            </button>
          ))}
          {ASSESSMENT_BY_MODULE.has(module.id) && (
            <button
              type="button"
              className="ds-btn"
              onClick={() => onOpenAssessment(module.id)}
            >
              {t('study.openAssess')}
            </button>
          )}
        </div>

        <div className="wf-study__tools">
          <span className="wf-panel__label">{t('study.tools')}</span>
          <span className="wf-sim__badges">
            {module.toolIds.map((id) => (
              <span key={id} className="wf-chip">
                {t(`op.${OPERATION_BY_ID.get(id)?.i18nBase ?? id}.label`)}
              </span>
            ))}
          </span>
        </div>
      </section>

      <section
        className="wf-panel wf-study__path"
        aria-label={t('study.path.title')}
      >
        <div className="wf-study__path-head">
          <span className="wf-panel__label">{t('study.path.title')}</span>
          <span className="wf-study__path-pos" data-step-total={steps.length}>
            {translate(lang, 'study.path.position', {
              n: stepIndex + 1,
              total: steps.length,
            })}
          </span>
        </div>
        <p className="wf-detect__hint">{t('study.path.intro')}</p>
        <ol className="wf-study__path-list">
          {steps.map((step) => {
            const state =
              step.index === stepIndex
                ? 'current'
                : step.index < stepIndex
                  ? 'behind'
                  : 'ahead';
            const label =
              step.kind === 'lab' && step.labId
                ? `${t('study.path.step.lab')}: ${t(`lab.${step.labId}.title`)}`
                : t(`study.path.step.${step.kind}`);
            return (
              <li
                key={`${step.kind}-${step.labId ?? step.index}`}
                className="wf-study__path-item"
                data-step-state={state}
              >
                <button
                  type="button"
                  className="ds-btn wf-study__path-btn"
                  data-step-kind={step.kind}
                  aria-current={state === 'current' ? 'step' : undefined}
                  onClick={() => runStep(step.index)}
                >
                  <span className="wf-study__path-num" aria-hidden="true">
                    {step.index + 1}
                  </span>
                  <span className="wf-study__path-label">{label}</span>
                  {state === 'current' && (
                    <span className="ds-sr-only">
                      {t('study.path.current')}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          className="ds-btn ds-btn-primary wf-study__path-next"
          onClick={() => runStep(Math.min(stepIndex + 1, lastStep))}
          disabled={stepIndex >= lastStep}
        >
          {t('study.path.next')}
          <Icon icon={ICONS.next} size="sm" />
        </button>
      </section>

      <ManualFlow key={module.id} moduleId={module.id} lang={lang} />

      <article className="wf-panel wf-study__content">
        {sections.map(({ section, level: lvl }) => {
          const key = `${base}.${lvl}.${section}`;
          const isList = STUDY_LIST_SECTIONS.includes(section);
          return (
            <section key={section} className="wf-study__section">
              <h3 className="wf-study__h">{t(`study.section.${section}`)}</h3>
              {isList ? <Lines text={t(key)} /> : <p>{t(key)}</p>}
            </section>
          );
        })}
      </article>

      <section className="wf-panel wf-study__checklist">
        <h3 className="wf-study__h">{t('study.checklist')}</h3>
        <div className="wf-study__checklist-grid">
          {STUDY_CHECKLIST_SECTIONS.map((s) => (
            <div key={s} className="wf-study__checklist-col">
              <h4 className="wf-study__h4">{t(`study.checklist.${s}`)}</h4>
              <Lines text={t(`${base}.checklist.${s}`)} />
            </div>
          ))}
        </div>
      </section>

      <section className="wf-panel wf-study__glossary" ref={glossaryRef}>
        <span className="wf-panel__label">{t('study.glossary')}</span>
        <p className="wf-detect__hint">{t('study.glossary.intro')}</p>
        <div className="wf-study__terms">
          {module.glossary.map((id) => (
            <button
              key={id}
              type="button"
              className="ds-btn ds-btn--sm"
              aria-expanded={openTerm === id}
              onClick={() => setOpenTerm((prev) => (prev === id ? null : id))}
            >
              {t(`glossary.${id}.term`)}
            </button>
          ))}
        </div>
        {openTerm && (
          <div className="wf-study__def" role="note">
            <div className="wf-study__def-head">
              <strong>{t(`glossary.${openTerm}.term`)}</strong>
              <button
                type="button"
                className="ds-btn ds-btn-ghost ds-btn--icon ds-btn--sm"
                aria-label={t('study.close')}
                onClick={() => setOpenTerm(null)}
              >
                <Icon icon={ICONS.close} size="sm" />
              </button>
            </div>
            <p className="wf-study__def-body">
              {t(`glossary.${openTerm}.def`)}
            </p>
          </div>
        )}
      </section>

      <p className="wf-sim__note" role="note">
        {t('study.standardsNote')}
      </p>
    </div>
  );
}

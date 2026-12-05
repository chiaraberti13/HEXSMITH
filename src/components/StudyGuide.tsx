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
import { translate, type Lang } from '../i18n/index.ts';
import { ICONS, Icon } from '../ds';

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
  const glossaryRef = useRef<HTMLElement>(null);

  const module = STUDY_BY_ID.get(moduleId) ?? STUDY_MODULES[0];

  // Cambiando modulo, chiudi la definizione aperta del glossario.
  useEffect(() => {
    setOpenTerm(null);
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

  const sections =
    level === 'base'
      ? STUDY_BASE_SECTIONS.map((s) => ({ section: s, level: 'base' as const }))
      : STUDY_ADV_SECTIONS.map((s) => ({
          section: s,
          level: 'advanced' as const,
        }));

  return (
    <div className="wf-study">
      <p className="wf-xss__intro">{t('study.intro')}</p>

      <section className="wf-panel wf-study__controls">
        <label className="wf-panel__label" htmlFor="wf-study-module">
          {t('study.module')}
        </label>
        <select
          id="wf-study-module"
          className="wf-select"
          value={module.id}
          onChange={(event) => onModuleChange(event.target.value)}
        >
          {STUDY_MODULES.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {translate(lang, `${entry.i18nBase}.title`)}
            </option>
          ))}
        </select>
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
                className="ds-btn ds-btn--sm"
                aria-pressed={level === value}
                onClick={() => setLevel(value)}
              >
                {t(`study.level.${value}`)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="ds-btn ds-btn-primary"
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

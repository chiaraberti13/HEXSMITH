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
import { normalizeText } from '../lib/search.ts';
import {
  GraduationCap,
  MonitorPlay,
  ArrowLeftRight,
  Binary,
  BookOpen,
  Cookie,
  Fingerprint,
  Globe,
  KeyRound,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** Topic icon for each study module: the card tile shows what the module is about. */
const MODULE_ICON: Record<string, LucideIcon> = {
  http: Globe,
  jwt: KeyRound,
  cookie: Cookie,
  csp: ShieldCheck,
  cors: ArrowLeftRight,
  encoding: Binary,
  hashing: Fingerprint,
};

interface StudyGuideProps {
  lang: Lang;
  moduleId?: string | undefined;
  onBackToCatalog?: () => void;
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
  onBackToCatalog,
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

  const module = STUDY_BY_ID.get(moduleId ?? '') ?? STUDY_MODULES[0];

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

  const visibleModules = STUDY_MODULES.filter((entry) => {
    const keys = [
      `${entry.i18nBase}.title`,
      `${entry.i18nBase}.summary`,
      ...STUDY_BASE_SECTIONS.map(
        (section) => `${entry.i18nBase}.base.${section}`,
      ),
      ...STUDY_ADV_SECTIONS.map(
        (section) => `${entry.i18nBase}.advanced.${section}`,
      ),
      ...entry.glossary.map((id) => `glossary.${id}.term`),
    ];
    const hay = normalizeText(keys.map(t).join(' '));
    return normalizeText(manualQuery)
      .split(/\s+/)
      .filter(Boolean)
      .every((word) => hay.includes(word));
  });
  const index = STUDY_MODULES.indexOf(module);
  const scrollTo = (id: string) => {
    const heading = document.getElementById(id);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start' });
  };

  if (!moduleId)
    return (
      <div className="wf-study eco-catalog-stack">
        <header className="eco-manual-head">
          <p className="ds-eyebrow">{t('overview.eyebrow')}</p>
          <h1>{t('study.pageTitle')}</h1>
          <p>{t('study.intro')}</p>
        </header>
        <div className="eco-stats">
          <div className="eco-stat">
            <div className="eco-stat-top">
              <strong>{STUDY_MODULES.length}</strong>
              <BookOpen className="eco-stat-icon" aria-hidden="true" />
            </div>
            <span>{t('study.modules')}</span>
          </div>
          <div className="eco-stat">
            <div className="eco-stat-top">
              <strong>{STUDY_LEVELS.length}</strong>
              <GraduationCap className="eco-stat-icon" aria-hidden="true" />
            </div>
            <span>{t('study.levelCount')}</span>
          </div>
          <div className="eco-stat">
            <div className="eco-stat-top">
              <strong>
                {new Set(STUDY_MODULES.map((m) => m.simulationId)).size}
              </strong>
              <MonitorPlay className="eco-stat-icon" aria-hidden="true" />
            </div>
            <span>{t('study.simCount')}</span>
          </div>
        </div>
        <section className="eco-controls">
          <div className="eco-searchrow">
            <label>
              {t('study.search')}
              <input
                type="search"
                value={manualQuery}
                onChange={(e) => setManualQuery(e.target.value)}
                placeholder={t('study.search.placeholder')}
              />
            </label>
            <button
              className="ds-btn"
              type="button"
              disabled={!manualQuery}
              onClick={() => setManualQuery('')}
            >
              {t('practice.reset')}
            </button>
          </div>
        </section>
        <p className="eco-count" role="status">
          {t('study.resultCount')}: {visibleModules.length}/
          {STUDY_MODULES.length}
        </p>
        <section aria-label={t('study.modules')}>
          <ul className="eco-manual-grid">
            {visibleModules.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  className="eco-card eco-manual-card"
                  onClick={() => onModuleChange(entry.id)}
                >
                  <span className="eco-tile" aria-hidden="true">
                    {(() => {
                      const Icon = MODULE_ICON[entry.id] ?? BookOpen;
                      return <Icon />;
                    })()}
                  </span>
                  <h2>{t(`${entry.i18nBase}.title`)}</h2>
                  <p>{t(`${entry.i18nBase}.summary`)}</p>
                  <span className="eco-actions">
                    {t('practice.open')} <ArrowRight aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {visibleModules.length === 0 && (
            <p className="eco-count" role="status">
              {t('search.emptyHint')}
            </p>
          )}
        </section>
      </div>
    );

  return (
    <div className="wf-study">
      <header className="eco-manual-head">
        <div className="eco-actions">
          {onBackToCatalog && (
            <button type="button" className="ds-btn" onClick={onBackToCatalog}>
              <ArrowLeft size={16} aria-hidden="true" />
              {t('study.catalog')}
            </button>
          )}
          <span>
            {t('study.module')} {index + 1}/{STUDY_MODULES.length}
          </span>
        </div>
        <p className="ds-eyebrow">{t('study.pageTitle')}</p>
        <h1>{t(`${base}.title`)}</h1>
        <p>{t(`${base}.summary`)}</p>
      </header>
      <div className="eco-manual-reader">
        <nav className="eco-manual-rail" aria-label={t('study.contents')}>
          <h2 className="eco-subhead">{t('study.contents')}</h2>
          {sections.map(({ section }) => (
            <button
              key={section}
              type="button"
              className="eco-manual-jump"
              onClick={() => scrollTo(`manual-section-${section}`)}
            >
              {t(`study.section.${section}`)}
            </button>
          ))}
          <button
            type="button"
            className="eco-manual-jump"
            onClick={() => scrollTo('manual-diagram')}
          >
            {t('study.diagram')}
          </button>
          <button
            type="button"
            className="eco-manual-jump"
            onClick={() => scrollTo('manual-checklist')}
          >
            {t('study.checklist')}
          </button>
          <button
            type="button"
            className="eco-manual-jump"
            onClick={() => scrollTo('manual-glossary')}
          >
            {t('study.glossary')}
          </button>
          <button
            type="button"
            className="eco-manual-jump"
            onClick={() => scrollTo('manual-path')}
          >
            {t('study.path.title')}
          </button>
        </nav>
        <div className="eco-manual-body">
          <section className="wf-panel eco-manual-panel wf-study__controls">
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

          <article className="wf-panel eco-manual-panel wf-study__content">
            {sections.map(({ section, level: lvl }) => {
              const key = `${base}.${lvl}.${section}`;
              const isList = STUDY_LIST_SECTIONS.includes(section);
              return (
                <section key={section} className="wf-study__section">
                  <h3
                    className="wf-study__h"
                    id={`manual-section-${section}`}
                    tabIndex={-1}
                  >
                    {t(`study.section.${section}`)}
                  </h3>
                  {isList ? <Lines text={t(key)} /> : <p>{t(key)}</p>}
                </section>
              );
            })}
          </article>

          <div id="manual-diagram" tabIndex={-1}>
            <ManualFlow key={module.id} moduleId={module.id} lang={lang} />
          </div>

          <section className="wf-panel eco-manual-panel wf-study__checklist">
            <h3 className="wf-study__h" id="manual-checklist" tabIndex={-1}>
              {t('study.checklist')}
            </h3>
            <div className="wf-study__checklist-grid">
              {STUDY_CHECKLIST_SECTIONS.map((s) => (
                <div key={s} className="wf-study__checklist-col">
                  <h4 className="wf-study__h4">{t(`study.checklist.${s}`)}</h4>
                  <Lines text={t(`${base}.checklist.${s}`)} />
                </div>
              ))}
            </div>
          </section>

          <section
            className="wf-panel eco-manual-panel wf-study__glossary"
            ref={glossaryRef}
          >
            <h3 className="wf-study__h" id="manual-glossary" tabIndex={-1}>
              {t('study.glossary')}
            </h3>
            <p className="wf-detect__hint">{t('study.glossary.intro')}</p>
            <div className="wf-study__terms">
              {module.glossary.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="ds-btn ds-btn--sm"
                  aria-expanded={openTerm === id}
                  onClick={() =>
                    setOpenTerm((prev) => (prev === id ? null : id))
                  }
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

          <section
            className="wf-panel eco-manual-panel wf-study__path"
            aria-label={t('study.path.title')}
          >
            <div className="wf-study__path-head">
              <h2 className="wf-study__h" id="manual-path" tabIndex={-1}>
                {t('study.path.title')}
              </h2>
              <span
                className="wf-study__path-pos"
                data-step-total={steps.length}
              >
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

          <p className="wf-sim__note" role="note">
            {t('study.standardsNote')}
          </p>
          <nav
            className="eco-actions wf-manual-pagination"
            aria-label={t('study.modules')}
          >
            {index > 0 && (
              <button
                type="button"
                className="ds-btn"
                onClick={() => onModuleChange(STUDY_MODULES[index - 1]!.id)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                {t('study.prev')}:{' '}
                {t(`${STUDY_MODULES[index - 1]!.i18nBase}.title`)}
              </button>
            )}
            {index < STUDY_MODULES.length - 1 && (
              <button
                type="button"
                className="ds-btn"
                onClick={() => onModuleChange(STUDY_MODULES[index + 1]!.id)}
              >
                {t('study.next')}:{' '}
                {t(`${STUDY_MODULES[index + 1]!.i18nBase}.title`)}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
